
export interface Stat {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

export interface Document {
  id: string;
  file_name: string;
  title: string | null;
  upload_date: string;
  size_bytes: number;
  doc_type: string | null;
  case_id: string | null;
  case_title: string | null;
  uploader: string;
  content?: string;
  summary?: string | null;
  created_at: number;
}

export interface Client {
    id: string;
    name: string;
    email: string;
    phone:string;
    address: string;
    case_count: number;
    created_at: number;
}

export interface Case {
    id: string;
    title: string;
    client_id: string;
    client_name: string;
    status: 'Ανοικτή' | 'Κλειστή' | 'Σε Έφεση';
    created_at: number;
    case_type: string;
    lawyer: string;
    amount: number;
    start_date: string;
    end_date: string | null;
}

export type TaskStatus = 'Νέα' | 'Σε εξέλιξη' | 'Ολοκληρωμένη' | 'To Do' | 'In Progress' | 'In Review' | 'Done';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'None' | null;

export interface Task {
    id: string;
    description: string; // Changed from title
    case_id: number;
    case_title?: string; // This will be joined client-side
    client_name?: string; // This will be joined client-side
    created_at: string;
    due_date: string;
    assigned_to: number;
    assignee_name?: string; // This will be joined client-side
    assignee_avatar?: string; // This will be joined client-side
    status: TaskStatus;
    priority: TaskPriority;
}

export interface User {
    id: string;
    name: string;
    avatar: string;
}

export interface Activity {
    id: string;
    type: 'TASK_COMPLETED' | 'DOCUMENT_UPLOADED' | 'NEW_CLIENT';
    description: string;
    author: string;
    timestamp: number;
    link: string;
}

export interface Expense {
    id: string;
    case_id: string;
    description: string;
    amount: number;
    date: string;
    category: 'Filing Fees' | 'Travel' | 'Expert Witness' | 'Other';
}

export interface BillingHour {
    id: string;
    case_id: string;
    user_id: string;
    user_name: string;
    hours: number;
    rate: number;
    date: string;
    description: string;
}

export interface Trial {
    id: string;
    case_id: string;
    date: string;
    location: string;
    judge: string;
    type: 'Hearing' | 'Deposition' | 'Trial';
}

export interface Decision {
    id: string;
    case_id: string;
    date: string;
    document_link: string;
    summary: string;
}
