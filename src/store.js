import BookReducer from "./ReactContainer/BookReducer";
import {createStore} from 'redux'
const store = createStore(
  BookReducer,
  window.__REDUX_DEVTOOLS_EXTENSION__ &&
    window.__REDUX_DEVTOOLS_EXTENSION__()
);
export default store