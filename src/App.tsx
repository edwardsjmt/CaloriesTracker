import { useEffect, useMemo, useReducer } from "react"
import { activityReducer, initialState } from "./reducer/activity-reducer"
import Form from "./Components/Form"
import ActivityList from "./Components/ActivityList"
import CalorieTracker from "./Components/CalorieTracker"

function App() {
  const [state, dispatch] = useReducer(activityReducer, initialState)

  const CanRestartApp = () => useMemo(() => state.activities.length ,[state.activities])

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state.activities))
  }, [state.activities])
  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-white uppercase font-bold text-center text-lg">Contador de calorías</h1>

          <button
            disabled={!CanRestartApp()}
            className="bg-gray-800 hover:bg-gray-900 uppercase text-white p-2 rounded-lg text-sm font-bold cursor-pointer
            disabled:opacity-10"
            onClick={() => dispatch({type: 'restart-app'})}
          >
            Reiniciar App
          </button>
        </div>
      </header>

      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form 
            dispatch={dispatch}
            state={state}
          />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="mx-auto max-w-4xl">
          <CalorieTracker 
            activities={state.activities}
          />
        </div>
      </section>

      <section className="p-10 mx-auto max-w-4xl">
        <ActivityList 
          activities={state.activities}
          dispatch={dispatch}
        />
      </section>
    </>
  )
}

export default App
