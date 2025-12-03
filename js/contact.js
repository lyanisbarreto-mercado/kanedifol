


function submitQuestion() {
var question = document.getElementById("question").value;
if (!question || question.length < 10) {
    alert("Please don't leave the space blank before submitting. And make sure it's more than 10 characters!");
    return;
} else if (question.length > 10){
    alert(`You asked: '${question}'... I'll respond as soon as I am able!`);
    return;
}
};