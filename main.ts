import { getAllComments } from "./commentService.js";
import { addComment, deleteComment, getSavedComments } from "./localStorageUtils.js";
import type { Comment } from "./commentInterface.js";
import { getLocation } from "./geoLocationService.js";

let comments: Comment[] | undefined = []
const commentsContainer = document.getElementById('comments-container')
const savedCommentsContainer = document.getElementById('saved-comments-container')


getAllComments().then(res => {
    comments = res;
    renderComments(comments as Comment[]);
    renderSavedComments()
    getLocation();
    console.log('Tela renderizada com sucesso');
});


function renderComments(comments: Comment[]) {
    if (!commentsContainer) return;
    commentsContainer.innerHTML = '';

    comments.forEach(comment => {
        const commentElement = document.createElement('p');
        const btn = document.createElement('button');
        btn.innerText = 'Salvar';
        btn.addEventListener('click', () => {
            addComment(comment);
            renderSavedComments()
        });

        commentElement.classList.add('comment');
        commentElement.innerHTML = `
            <h3>${comment.title}</h3>
        `;
        commentsContainer.appendChild(commentElement);
        commentElement.appendChild(btn);
    });
}

function renderSavedComments() {
    if (!savedCommentsContainer) return;
    const savedComments = getSavedComments()

    savedCommentsContainer.innerHTML = '';
    savedComments.forEach((comment: Comment) => {
        const btn = document.createElement('button');
        btn.innerText = 'Deletar';
        btn.addEventListener('click', () => {
            deleteComment(comment.id);
            renderSavedComments()
        });


        const commentElement = document.createElement('p');
        commentElement.classList.add('comment');
        commentElement.innerHTML = `
            <h3>${comment.title}</h3>
        `;
        savedCommentsContainer.appendChild(commentElement);
        commentElement.appendChild(btn);
    });
}