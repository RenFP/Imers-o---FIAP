import type { Comment } from "./commentInterface";

const API_URL = 'https://jsonplaceholder.typicode.com/todos/';

export async function getAllComments(): Promise<Comment[] | undefined> {
    try{
        const response = (await fetch(API_URL)).json();
        return response;
    } catch (error) {
        console.error('Error fetching comments:', error);
    }
    
}