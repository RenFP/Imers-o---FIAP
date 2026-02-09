import type { Comment } from "./commentInterface.js";

function addComment(comment: Comment) {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");

    if (!comments.some((c: Comment) => c.id === comment.id)) {
        comments.push(
            {
                id: comment.id,
                title: comment.title
            }
        );
    }
    else {
        alert("Comentário já foi salvo!");
    }
    localStorage.setItem("comments", JSON.stringify(comments));
}

function getSavedComments(): Comment[] {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");
    return comments;
}

function clearSavedComments() {
    localStorage.removeItem("comments");
}

function deleteComment(commentId: number) {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");
    const updatedComments = comments.filter((c: Comment) => c.id !== commentId);
    localStorage.setItem("comments", JSON.stringify(updatedComments));
}

export { addComment, getSavedComments, clearSavedComments, deleteComment };