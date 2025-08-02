import React, { useState, useEffect } from 'react';
import { useDispatch } from "react-redux";
import { setStudents, setAlertBox } from '../store';
import AlertComponent from './AlertComponent';

const MarkPresent = () => {
    const [rollNumber, setRollNumber] = useState('');
    const [name, setName] = useState('');
    const dispatch = useDispatch();

    // Load students from localStorage on first load
    useEffect(() => {
        const stored = localStorage.getItem("students");
        if (stored) {
            const parsed = JSON.parse(stored);
            dispatch(setStudents(parsed));
        }
    }, [dispatch]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (name.trim() === "" || rollNumber.trim() === "") {
            dispatch(setAlertBox({
                title: "Empty Fields",
                message: "All the fields are required!",
                color: "orange",
                show: true
            }));
            return;
        }

        const newStudent = {
            id: Date.now(),
            rollNumber,
            name,
            checkin: new Date().toLocaleTimeString(),
            checkout: ""
        };

        // Get existing students from localStorage
        const existing = JSON.parse(localStorage.getItem("students")) || [];
        const updatedList = [...existing, newStudent];

        // Save updated list
        localStorage.setItem("students", JSON.stringify(updatedList));
        dispatch(setStudents(updatedList));

        // Clear inputs
        setRollNumber('');
        setName('');

        dispatch(setAlertBox({
            title: "Attendance Marked",
            message: `${name}'s attendance is marked.`,
            color: "teal",
            show: true
        }));
    };

    return (
        <>
            <AlertComponent />
            <div className="flex justify-center min-h-screen items-center flex-wrap">
                <div className="w-full max-w-xs">
                    <form
                        className="bg-white shadow-2xl shadow-purple-300 rounded px-8 pt-6 pb-8 mb-4"
                        onSubmit={handleSubmit}
                        autoComplete="off"
                    >
                        <h1 className='text-2xl font-bold mb-6 text-purple-400 text-center'>
                            Enter Present Student Details
                        </h1>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2">
                                Student Full Name
                            </label>
                            <input
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                type="text"
                                placeholder="Student Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2">
                                Roll Number
                            </label>
                            <input
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                type="text"
                                placeholder="Enter Roll Number"
                                value={rollNumber}
                                onChange={(e) => setRollNumber(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <button
                                className="bg-purple-500 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                                type="submit"
                            >
                                Add Student
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default MarkPresent;
