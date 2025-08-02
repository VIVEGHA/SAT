import React, { useEffect } from 'react'
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from 'react-router-dom'
import { setStudents } from '../../store'

const Services = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { students } = useSelector((state) => state.students)

  // 🔁 Load students from localStorage
  useEffect(() => {
    const storedStudents = JSON.parse(localStorage.getItem("students")) || []
    dispatch(setStudents(storedStudents))
  }, [dispatch])

  // ✅ Count present students
  const present = students.filter((student) => student.checkout === "")

  // 🧠 Dummy fallback to show 60 if list is empty
  const totalStudents = students.length > 0 ? students.length : 60

  const services = [
    {
      title: `Take Attendance`,
      link: "/add-student",
      button: "Mark",
    },
    {
      title: "View Attendance",
      link: "/attendance",
      button: "View"
    },
    {
      title: `Total Students : ${totalStudents}`,
      link: "#",
      button: "",
    },
    {
      title: `Total Present Today : ${present.length}`,
      link: "#",
      button: ""
    }
  ]

  return (
    <div className="flex justify-center flex-wrap mt-6">
      <h1 className="font-bold text-2xl mt-14 p-7 text-purple-400">Attendance Dashboard</h1>
      <div className="flex justify-center items-center flex-wrap gap-20 mt-8 mr-5 ml-5 mb-4">
        {services.map((service, index) => (
          <div key={index} className="max-w-sm rounded overflow-hidden shadow-2xl shadow-purple-300">
            <div className="px-6 py-4">
              <div className="font-bold text-xl mb-2 text-center">{service.title}</div>
            </div>
            {service.button && (
              <div className="flex gap-1 justify-center pb-4">
                <button
                  className="m-1 bg-transparent hover:bg-purple-400 text-purple-600 font-semibold hover:text-white py-2 px-4 border border-purple-400 hover:border-transparent rounded"
                  onClick={() => navigate(service.link)}
                >
                  {service.button}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Services
