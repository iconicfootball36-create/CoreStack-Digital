import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  CONFIRMED_JOB_OPENINGS,
  CONFIRMED_PRODUCTS,
  CONFIRMED_TEAM_MEMBERS,
} from '../data/confirmedData';
import {
  ApplicationStatus,
  CareerApplication,
  ContactEnquiry,
  EnquiryStatus,
  EnquiryType,
  FIELD_LIMITS,
  JobOpening,
  ProductListing,
  TeamMember,
} from '../types';
import { db, handleFirestoreError, OperationType } from './firebase';

function createSafeDocId(prefix: string): string {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/[^a-zA-Z0-9_-]/g, '')
      : `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${randomPart}`.slice(0, 128);
}

function clampString(value: string | undefined, maxLength: number): string {
  return (value ?? '').trim().slice(0, maxLength);
}

// --- Public Catalog Reads ---

export async function fetchPublicTeamMembers(): Promise<TeamMember[]> {
  const path = 'teamMembers';
  try {
    const q = query(collection(db, path), where('active', '==', true), limit(50));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return CONFIRMED_TEAM_MEMBERS;
    }
    const members = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<TeamMember, 'id'>),
    }));
    return members.sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublicProducts(): Promise<ProductListing[]> {
  const path = 'products';
  try {
    const q = query(collection(db, path), where('active', '==', true), limit(50));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return CONFIRMED_PRODUCTS;
    }
    const products = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<ProductListing, 'id'>),
    }));
    return products.sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublicJobOpenings(): Promise<JobOpening[]> {
  const path = 'jobOpenings';
  try {
    const q = query(collection(db, path), where('isOpen', '==', true), limit(50));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return CONFIRMED_JOB_OPENINGS;
    }
    const jobs = snapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...(docSnap.data() as Omit<JobOpening, 'id'>),
    }));
    return jobs.sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

// --- Public Submissions ---

export interface ApplicationSubmissionInput {
  fullName: string;
  email: string;
  whatsappNumber: string;
  location: string;
  position: string;
  relevantSkills: string;
  portfolioUrl: string;
  linkedinUrl?: string;
  motivation: string;
  additionalInfo?: string;
  consentAccepted: boolean;
}

export async function submitCareerApplication(
  input: ApplicationSubmissionInput
): Promise<string> {
  const id = createSafeDocId('app');
  const path = `applications/${id}`;

  const fullName = clampString(input.fullName, FIELD_LIMITS.FULL_NAME_MAX);
  const email = clampString(input.email, FIELD_LIMITS.EMAIL_MAX);
  const whatsappNumber = clampString(input.whatsappNumber, FIELD_LIMITS.WHATSAPP_MAX);
  const location = clampString(input.location, FIELD_LIMITS.LOCATION_MAX);
  const position = clampString(input.position, FIELD_LIMITS.POSITION_MAX);
  const relevantSkills = clampString(input.relevantSkills, FIELD_LIMITS.SKILLS_MAX);
  const portfolioUrl = clampString(input.portfolioUrl, FIELD_LIMITS.URL_MAX);
  const linkedinUrl = clampString(input.linkedinUrl, FIELD_LIMITS.URL_MAX);
  const motivation = clampString(input.motivation, FIELD_LIMITS.MOTIVATION_MAX);
  const additionalInfo = clampString(input.additionalInfo, FIELD_LIMITS.ADDITIONAL_INFO_MAX);

  if (
    fullName.length < FIELD_LIMITS.FULL_NAME_MIN ||
    !FIELD_LIMITS.EMAIL_REGEX.test(email) ||
    whatsappNumber.length < FIELD_LIMITS.WHATSAPP_MIN ||
    location.length < FIELD_LIMITS.LOCATION_MIN ||
    position.length < FIELD_LIMITS.POSITION_MIN ||
    relevantSkills.length < FIELD_LIMITS.SKILLS_MIN ||
    portfolioUrl.length < FIELD_LIMITS.URL_MIN ||
    motivation.length < FIELD_LIMITS.MOTIVATION_MIN ||
    !input.consentAccepted
  ) {
    throw new Error('Please verify all required application fields before submitting.');
  }

  const payload: Record<string, unknown> = {
    fullName,
    email,
    whatsappNumber,
    location,
    position,
    relevantSkills,
    portfolioUrl,
    motivation,
    consentAccepted: true,
    status: 'submitted',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (linkedinUrl) {
    payload.linkedinUrl = linkedinUrl;
  }
  if (additionalInfo) {
    payload.additionalInfo = additionalInfo;
  }

  try {
    await setDoc(doc(db, 'applications', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export interface ContactEnquiryInput {
  fullName: string;
  email: string;
  organization?: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
}

export async function submitContactEnquiry(input: ContactEnquiryInput): Promise<string> {
  const id = createSafeDocId('enq');
  const path = `contactEnquiries/${id}`;

  const fullName = clampString(input.fullName, FIELD_LIMITS.FULL_NAME_MAX);
  const email = clampString(input.email, FIELD_LIMITS.EMAIL_MAX);
  const organization = clampString(input.organization, FIELD_LIMITS.ORGANIZATION_MAX);
  const subject = clampString(input.subject, FIELD_LIMITS.SUBJECT_MAX);
  const message = clampString(input.message, FIELD_LIMITS.MESSAGE_MAX);

  if (
    fullName.length < FIELD_LIMITS.FULL_NAME_MIN ||
    !FIELD_LIMITS.EMAIL_REGEX.test(email) ||
    subject.length < FIELD_LIMITS.SUBJECT_MIN ||
    message.length < FIELD_LIMITS.MESSAGE_MIN
  ) {
    throw new Error('Please verify all required enquiry fields before submitting.');
  }

  const payload: Record<string, unknown> = {
    fullName,
    email,
    enquiryType: input.enquiryType,
    subject,
    message,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (organization) {
    payload.organization = organization;
  }

  try {
    await setDoc(doc(db, 'contactEnquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// --- Admin Operations (Authorized Admin Only) ---

export async function adminFetchAllTeamMembers(): Promise<TeamMember[]> {
  const path = 'teamMembers';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TeamMember, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchAllProducts(): Promise<ProductListing[]> {
  const path = 'products';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProductListing, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchAllJobOpenings(): Promise<JobOpening[]> {
  const path = 'jobOpenings';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobOpening, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchApplications(): Promise<CareerApplication[]> {
  const path = 'applications';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<CareerApplication, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminFetchEnquiries(): Promise<ContactEnquiry[]> {
  const path = 'contactEnquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactEnquiry, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function adminUpdateApplicationStatus(
  id: string,
  status: ApplicationStatus
): Promise<void> {
  const path = `applications/${id}`;
  try {
    await updateDoc(doc(db, 'applications', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteApplication(id: string): Promise<void> {
  const path = `applications/${id}`;
  try {
    await deleteDoc(doc(db, 'applications', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminUpdateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  const path = `contactEnquiries/${id}`;
  try {
    await updateDoc(doc(db, 'contactEnquiries', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function adminDeleteEnquiry(id: string): Promise<void> {
  const path = `contactEnquiries/${id}`;
  try {
    await deleteDoc(doc(db, 'contactEnquiries', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveTeamMember(
  member: Omit<TeamMember, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const id = member.id || createSafeDocId('member');
  const path = `teamMembers/${id}`;
  const fields: Record<string, unknown> = {
    fullName: clampString(member.fullName, FIELD_LIMITS.FULL_NAME_MAX),
    identityTag: clampString(member.identityTag, 60),
    position: clampString(member.position, FIELD_LIMITS.POSITION_MAX),
    photoUrl: clampString(member.photoUrl, 500),
    linkedinUrl: clampString(member.linkedinUrl, FIELD_LIMITS.URL_MAX),
    githubUrl: clampString(member.githubUrl, FIELD_LIMITS.URL_MAX),
    xUrl: clampString(member.xUrl, FIELD_LIMITS.URL_MAX),
    displayOrder: Number(member.displayOrder) || 1,
    active: Boolean(member.active),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'teamMembers', id), {
        ...fields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'teamMembers', id), fields);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function adminDeleteTeamMember(id: string): Promise<void> {
  const path = `teamMembers/${id}`;
  try {
    await deleteDoc(doc(db, 'teamMembers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveProductListing(
  product: Omit<ProductListing, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const id = product.id || createSafeDocId('prod');
  const path = `products/${id}`;
  const cleanFeatures = (product.features || [])
    .map((f) => clampString(f, 120))
    .filter(Boolean)
    .slice(0, 10);

  const fields: Record<string, unknown> = {
    slug: clampString(product.slug, 80).toLowerCase(),
    name: clampString(product.name, 100),
    category: clampString(product.category, 100),
    status: product.status,
    description: clampString(product.description, 1000),
    features: cleanFeatures,
    websiteUrl: clampString(product.websiteUrl, FIELD_LIMITS.URL_MAX),
    imageUrl: clampString(product.imageUrl, 500),
    displayOrder: Number(product.displayOrder) || 1,
    active: Boolean(product.active),
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'products', id), {
        ...fields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'products', id), fields);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function adminDeleteProductListing(id: string): Promise<void> {
  const path = `products/${id}`;
  try {
    await deleteDoc(doc(db, 'products', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSaveJobOpening(
  job: Omit<JobOpening, 'createdAt' | 'updatedAt'>,
  isNew: boolean
): Promise<void> {
  const id = job.id || createSafeDocId('job');
  const path = `jobOpenings/${id}`;
  const cleanResp = (job.responsibilities || [])
    .map((r) => clampString(r, 200))
    .filter(Boolean)
    .slice(0, 10);

  const fields: Record<string, unknown> = {
    title: clampString(job.title, 120),
    department: clampString(job.department, 80),
    commitmentType: clampString(job.commitmentType, 80),
    location: clampString(job.location, 100),
    summary: clampString(job.summary, 1000),
    responsibilities: cleanResp,
    isOpen: Boolean(job.isOpen),
    displayOrder: Number(job.displayOrder) || 1,
    updatedAt: serverTimestamp(),
  };

  try {
    if (isNew) {
      await setDoc(doc(db, 'jobOpenings', id), {
        ...fields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'jobOpenings', id), fields);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
  }
}

export async function adminDeleteJobOpening(id: string): Promise<void> {
  const path = `jobOpenings/${id}`;
  try {
    await deleteDoc(doc(db, 'jobOpenings', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function adminSeedBaselineCatalog(): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const member of CONFIRMED_TEAM_MEMBERS) {
      batch.set(doc(db, 'teamMembers', member.id), {
        fullName: member.fullName,
        identityTag: member.identityTag ?? '',
        position: member.position,
        photoUrl: member.photoUrl,
        linkedinUrl: member.linkedinUrl ?? '',
        githubUrl: member.githubUrl ?? '',
        xUrl: member.xUrl ?? '',
        displayOrder: member.displayOrder,
        active: member.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const product of CONFIRMED_PRODUCTS) {
      batch.set(doc(db, 'products', product.id), {
        slug: product.slug,
        name: product.name,
        category: product.category,
        status: product.status,
        description: product.description,
        features: product.features,
        websiteUrl: product.websiteUrl ?? '',
        imageUrl: product.imageUrl ?? '',
        displayOrder: product.displayOrder,
        active: product.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const job of CONFIRMED_JOB_OPENINGS) {
      batch.set(doc(db, 'jobOpenings', job.id), {
        title: job.title,
        department: job.department,
        commitmentType: job.commitmentType,
        location: job.location,
        summary: job.summary,
        responsibilities: job.responsibilities,
        isOpen: job.isOpen,
        displayOrder: job.displayOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed_catalog');
  }
}
