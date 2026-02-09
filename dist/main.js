import { getAllComments } from "./commentService.js";
import { addComment, deleteComment, getSavedComments } from "./localStorageUtils.js";
import { getLocation } from "./geoLocationService.js";
let comments = [];
const commentsContainer = document.getElementById('comments-container');
const savedCommentsContainer = document.getElementById('saved-comments-container');
getAllComments().then(res => {
    comments = res;
    renderComments(comments);
    renderSavedComments();
    getLocation();
});
function renderComments(comments) {
    if (!commentsContainer)
        return;
    commentsContainer.innerHTML = '';
    comments.forEach(comment => {
        const commentElement = document.createElement('p');
        const btn = document.createElement('button');
        btn.innerText = 'Salvar';
        btn.addEventListener('click', () => {
            addComment(comment);
            renderSavedComments();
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
    if (!savedCommentsContainer)
        return;
    const savedComments = getSavedComments();
    savedCommentsContainer.innerHTML = '';
    savedComments.forEach((comment) => {
        const btn = document.createElement('button');
        btn.innerText = 'Deletar';
        btn.addEventListener('click', () => {
            deleteComment(comment.id);
            renderSavedComments();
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
