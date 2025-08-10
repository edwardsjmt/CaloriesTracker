import { useEffect, useState } from "react";
import type { Dispatch } from "react";
import {v4 as uuidv4} from 'uuid'
import { categories } from "../data/categories";
import type { Activity } from "../types";
import type { activityActions, activityState } from "../reducer/activity-reducer";

type FormProps = {
  dispatch: Dispatch<activityActions>
  state: activityState
}

export default function Form({dispatch, state} : FormProps) {

  const initialState : Activity = {
    id: uuidv4(),
    category: 1,
    name: '',
    calories: 0
  }

  const [activity, setActivity] = useState<Activity>(initialState)

  useEffect(() => {
    if(state.activeId) {
      const selectedActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId) [0]
      setActivity(selectedActivity)
    }
  }, [state.activeId])

  const handleChange = (e : React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>)=> {
    const isNumberField = ['category', 'calories'].includes(e.target.id)
    
    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value
    })
  }

  const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch({type: 'save-activity', payload: {newActivity: activity}})
    setActivity({
      ...initialState,
      id: uuidv4()
    })
  }

  const isValidActivity = () => {
    const {name, calories} = activity
    return name.trim() !== '' && calories > 0
  }

  return (
    <form 
      className="bg-white p-10 rounded-lg shadow space-y-5"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-2">
        <label className="font-bold" htmlFor="category">Category:</label>
        <select 
          className="p-2 rounded-lg bg-white border border-slate-300"
          id="category"
          value={activity.category}
          onChange={handleChange}
        >
          {categories.map(category => (
            <option
              key={category.id}
              value={category.id}
            >
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-2">
          <label className="font-bold" htmlFor="name">Activity</label>
          <input 
            id="name"
            type="text"
            className="p-2 rounded-lg bg-white border border-slate-300"
            placeholder="Ex. Orange Juice, Apple, Sandwich, Running, Football"
            value={activity.name}
            onChange={handleChange}
          />
      </div>

      <div className="grid grid-cols-1 gap-2">
          <label className="font-bold" htmlFor="calories">Calories</label>
          <input 
            id="calories"
            type="number"
            className="p-2 rounded-lg bg-white border border-slate-300"
            placeholder="Ex. 300 or 500"
            value={activity.calories}
            onChange={handleChange}
          />
      </div>

      <input
        className="text-center w-full bg-gray-800 hover:bg-gray-900 text-white font-bold p-3 
          cursor-pointer disabled:opacity-10"
        type="submit"
        value={activity.category === 1 ? "Register Food" : "Register WorkOut"}
        disabled={!isValidActivity()}
      />
    </form>
  )
}
