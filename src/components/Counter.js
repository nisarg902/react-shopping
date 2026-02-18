import { useReducer } from "react";

export default function Counter() {

  function reducer(state, action) {
    switch (action.type) {
      case "increment":
        return { count: state.count + 1 };
      case "decrement":
        return { count: state.count - 1 };
      case "reset":
        return { count: 0 };
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4 text-center" style={{ width: "300px" }}>
        <h4>UseReduce()</h4>
        <h3 className="mb-3">Counter App</h3>

        <h1 className="display-4 fw-bold text-primary">
          {state.count}
        </h1>

        <div className="d-flex justify-content-between mt-4">
          <button
            className="btn btn-success w-25"
            onClick={() => dispatch({ type: "increment" })}
          >
            +
          </button>

          <button
            className="btn btn-danger w-25"
            onClick={() => dispatch({ type: "decrement" })}
          >
            -
          </button>

          <button
            className="btn btn-secondary w-25"
            onClick={() => dispatch({ type: "reset" })}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
