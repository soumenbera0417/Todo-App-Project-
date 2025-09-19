function TodoItem1() {
let todoName = "Bye Milk";
let todoDate = "04/10/2003"

  return (
    <div class="container">
      <div class="row kg-row">
        <div class="col-4" >
          {todoName}
        </div>

        <div class="col-3">
          {todoDate}
        </div>

        <div class="col-2" >
          <button type="button" class="btn btn-danger kg-button">
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem1;