function TodoItem2() {
  let todoName = "Go to collage";
  let todoDate = "04/12/2003";

  return (
    <div class="container ">
      <div class="row kg-row">
        <div class="col-4">{todoName}</div>

        <div class="col-3">{todoDate}</div>

        <div class="col-2">
          <button type="button" class="btn btn-danger kg-button">
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem2;
