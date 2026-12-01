import { Increment, Decrement, Reset } from "./BookType";
const Increment_Action = () => {
    return { type: Increment }
}
const Decrement_Action = () => {
    return { type: Decrement }
}
const Reset_Action = () => {
    return { type: Reset }
}
export { Increment_Action, Decrement_Action, Reset_Action }

