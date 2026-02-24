export interface ObjectItem {
    id?: string;
    name: string;
    category: string;
    description: string;
    image_data?: string;  // This should be string for base64
    created_at?: Date;
}

export interface ObjectListItem {
image_data: any;
    id: string;
    name: string;
    category: string;
    description: string;
    created_at: Date;
}