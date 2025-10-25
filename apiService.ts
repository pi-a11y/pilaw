
import { db } from '../firebase';
import { 
    collection, getDocs, getDoc, doc, addDoc, updateDoc, query, where 
} from 'firebase/firestore';
import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import type { Document, Stat, Client, Case, Task, User, TaskStatus, Activity, Expense, BillingHour } from '../types';
import {
    CASES_COLLECTION,
    CLIENTS_COLLECTION,
    DOCUMENTS_COLLECTION,
    TASKS_COLLECTION,
    USERS_COLLECTION,
    STATS_COLLECTION,
    ACTIVITY_COLLECTION,
    EXPENSES_COLLECTION,
    BILLING_HOURS_COLLECTION
} from '../config';

// Since we are in Vertex AI Studio, the API key is handled by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY, vertexai: true });

// --- Firestore Data Fetching Functions ---

async function getCollection<T>(collectionName: string): Promise<T[]> {
    const col = collection(db, collectionName);
    const snapshot = await getDocs(col);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
}

async function getDocumentById<T>(collectionName: string, id: string): Promise<T> {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) {
        throw new Error(`${collectionName} document with id ${id} not found`);
    }
    return { id: docSnap.id, ...docSnap.data() } as T;
}

async function getCollectionByQuery<T>(collectionName: string, field: string, value: string): Promise<T[]> {
    const col = collection(db, collectionName);
    const q = query(col, where(field, "==", value));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as T));
}

// --- API Service Functions ---

export const getDocuments = (): Promise<Document[]> => getCollection<Document>(DOCUMENTS_COLLECTION);
export const getClients = (): Promise<Client[]> => getCollection<Client>(CLIENTS_COLLECTION);
export const getStats = (): Promise<Stat[]> => getCollection<Stat>(STATS_COLLECTION);
export const getCases = (): Promise<Case[]> => getCollection<Case>(CASES_COLLECTION);
export const getUsers = (): Promise<User[]> => getCollection<User>(USERS_COLLECTION);
export const getTasks = (): Promise<Task[]> => getCollection<Task>(TASKS_COLLECTION);
export const getActivity = (): Promise<Activity[]> => getCollection<Activity>(ACTIVITY_COLLECTION);

export const getCaseById = (caseId: string): Promise<Case> => getDocumentById<Case>(CASES_COLLECTION, caseId);
export const getTasksForCase = (caseId: string): Promise<Task[]> => getCollectionByQuery<Task>(TASKS_COLLECTION, 'caseId', caseId);
export const getDocumentsForCase = (caseId: string): Promise<Document[]> => getCollectionByQuery<Document>(DOCUMENTS_COLLECTION, 'caseId', caseId);
export const getExpensesForCase = (caseId: string): Promise<Expense[]> => getCollectionByQuery<Expense>(EXPENSES_COLLECTION, 'caseId', caseId);
export const getBillingHoursForCase = (caseId: string): Promise<BillingHour[]> => getCollectionByQuery<BillingHour>(BILLING_HOURS_COLLECTION, 'caseId', caseId);

export const summarizeDocument = async (documentId: string): Promise<{ summary: string }> => {
    const docData = await getDocumentById<Document>(DOCUMENTS_COLLECTION, documentId);
    const contentToSummarize = docData.content;

    if (!contentToSummarize) {
        throw new Error("Document has no content to summarize.");
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            role: 'user',
            parts: [{ text: `Please summarize the following legal document text in Greek. Focus on the key points, involved parties, and any legal actions or conclusions. The summary should be concise and clear for a lawyer to quickly grasp the document's essence:\n\n---\n\n${contentToSummarize}` }]
        },
        config: { systemInstruction: 'You are an expert legal assistant specializing in summarizing Greek legal documents.' }
    });

    const summary = response.text;
    
    const docRef = doc(db, DOCUMENTS_COLLECTION, documentId);
    await updateDoc(docRef, { summary });

    return { summary };
};

export const createCase = async (caseData: Omit<Case, 'id'>): Promise<Case> => {
    const docRef = await addDoc(collection(db, CASES_COLLECTION), caseData);
    return { id: docRef.id, ...caseData };
};

export const createTask = async (taskData: Omit<Task, 'id'>): Promise<Task> => {
    const docRef = await addDoc(collection(db, TASKS_COLLECTION), taskData);
    return { id: docRef.id, ...taskData };
};

export const updateTaskStatus = async (taskId: string, status: TaskStatus): Promise<Task> => {
    const taskRef = doc(db, TASKS_COLLECTION, taskId);
    await updateDoc(taskRef, { status });
    const updatedDoc = await getDoc(taskRef);
    return { id: updatedDoc.id, ...updatedDoc.data() } as Task;
};

export const createExpense = async (expenseData: Omit<Expense, 'id'>): Promise<Expense> => {
    const docRef = await addDoc(collection(db, EXPENSES_COLLECTION), expenseData);
    return { id: docRef.id, ...expenseData };
};

export const createBillingHour = async (billingData: Omit<BillingHour, 'id'>): Promise<BillingHour> => {
    const docRef = await addDoc(collection(db, BILLING_HOURS_COLLECTION), billingData);
    return { id: docRef.id, ...billingData };
};

export const uploadDocument = (file: File): Promise<Document> => {
    console.warn("File upload requires a backend function. This is a placeholder.");
    return Promise.reject(new Error("File upload not implemented. Please set up a backend function."));
};
