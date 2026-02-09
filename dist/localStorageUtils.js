function addComment(comment) {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");
    if (!comments.some((c) => c.id === comment.id)) {
        comments.push({
            id: comment.id,
            title: comment.title
        });
    }
    else {
        alert("Comentário já foi salvo!");
    }
    localStorage.setItem("comments", JSON.stringify(comments));
}
function getSavedComments() {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");
    return comments;
}
function clearSavedComments() {
    localStorage.removeItem("comments");
}
function deleteComment(commentId) {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]");
    const updatedComments = comments.filter((c) => c.id !== commentId);
    localStorage.setItem("comments", JSON.stringify(updatedComments));
}
export { addComment, getSavedComments, clearSavedComments, deleteComment };
