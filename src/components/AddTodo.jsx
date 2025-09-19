function AddTodo() {
  return (
    <div class="container text-center">
      <div class="row">
        <div class="col-4" >
          <input type="text" placeholder="Enter Todo Here" />
        </div>

        <div class="col-3" >
          <input type="date" />
        </div>

        <div class="col-2 item-button" >
          <button type="button" class="btn btn-success kg-button ">
            Success
          </button>
        </div>
      </div>
    </div>
  );
}
export default AddTodo;
