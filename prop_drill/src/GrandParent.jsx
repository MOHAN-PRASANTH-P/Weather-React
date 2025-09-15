import { createContext } from "react"
import { Parent } from "./Parent"

export const GrandContext = createContext();

export const GrandParent = () => {

    const data = "Hi I am from GrandParent"

  return (
    <div className="Box">
        <h3>GrandParent</h3>
        <GrandContext.Provider value={data}>
        <Parent />
        </GrandContext.Provider>
    </div>
  )
}