const API_URL = 'https://jsonplaceholder.typicode.com/todos/';
export async function getAllComments() {
    try {
        const response = (await fetch(API_URL)).json();
        return response;
    }
    catch (error) {
        console.error('Error fetching comments:', error);
    }
}
