function handleExamSubmit(answers) {
  saveAnswersToDatabase(answers); 
  setAnswers({});
}
