"use client";
import axios from "axios";
import React, { useState, useEffect, Fragment, use } from "react";
import { toast, ToastContainer } from "react-toastify";

type Employee = {
    id: number;
    name: string;
    age: number;
    isActive: number;
};

const Crud = () => {

    const [show, setShow] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [data, setData] = useState<Employee[]>([]);
    //for add new 
    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [isActive, setIsActive] = useState(0);
    //for Edit

    const empdata: Employee[] = [
        { id: 1, name: "Shoaib", age: 23, isActive: 1 },
        { id: 2, name: "Saeed", age: 56, isActive: 1 },
        { id: 3, name: "Hashir", age: 21, isActive: 1 },
    ];


    useEffect(() => {
        getData();
    }, []);
    const getData = () => {
        axios.get("/api/Employees")
            .then((result) => {
                setData(result.data)
            })
            .catch((error) => {
                console.log(error);
            })
    }

    const handleClose = () => {
        setShow(false);
        setSelectedEmployee(null);
    };

    const handleEdit = (item: Employee) => {
        setSelectedEmployee(item);
        setShow(true);
        axios.get(`/api/Employees/${item.id}`)
            .then((result) => {
                setName(result.data.name),
                    setAge(result.data.age),
                    setIsActive(result.data.isActive)
                setId(id)
                toast.success('Employee has been updated')


            })
            .catch((error) => {
                toast.error(error)

            })
    };
    const handleDelete = (item: Employee) => {
        if (window.confirm("Are you sure to delete this employee") == true) {
            axios.delete(`/api/Employees/${item.id}`)
                .then((result) => {
                    if (result.status === 200) {
                        toast.success('Employee has been Deleted')
                        getData()
                    }
                })
                .catch((error) => {
                    toast.error(error)

                })

        }
    }
    const handleUpdate = () => {
        if (!selectedEmployee) return;

        const updated = data.map((item) =>
            item.id === selectedEmployee.id ? selectedEmployee : item
        );

        setData(updated);
        setShow(false);
        setSelectedEmployee(null);
    };
    const handleSave = () => {
        const url = '/api/Employees';
        const data = {
            "name": name,
            "age": age,
            "isActive": isActive
        }
        axios.post(url, data)
            .then((result) => {
                getData();
                clear();
                toast.success('Employee has been added')
            })
    }
    const clear = () => {
        setName(''),
            setAge(''),
            setIsActive(0)

    }
    return (

        <div className="container py-5">
            <div className="card shadow-lg border-0 rounded-4">
                <div className="card-header bg-primary text-white">
                    <h3 className="mb-0">Employee Management</h3>
                </div>

                <div className="card-body">
                    <Fragment>
                        <ToastContainer />
                        <div className="row g-3 mb-4">

                            <div className="col-md-4">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Employee Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="col-md-3">
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="Age"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                />
                            </div>

                            <div className="col-md-2 d-flex align-items-center">
                                <div className="form-check">
                                    <input
                                        className="form-check-input"
                                        type="checkbox"
                                        checked={isActive === 1}
                                        onChange={(e) => setIsActive(e.target.checked ? 1 : 0)}
                                    />
                                    <label className="form-check-label">
                                        Active
                                    </label>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <button
                                    className="btn btn-success w-100"
                                    onClick={handleSave}
                                >
                                    Add Employee
                                </button>
                            </div>

                        </div>
                        <table className="table table-hover table-bordered align-middle">
                            <thead className="table-dark">                                <tr>
                                <th scope="col">#</th>
                                <th scope="col">Name</th>
                                <th scope="col">Age</th>
                                <th scope="col">isActive</th>
                                <th >Actions</th>

                            </tr>
                            </thead>
                            <tbody>
                                {data && data.length ?
                                    data.map((item, index) => {
                                        return (
                                            <tr key={index}>
                                                <td>{index + 1}</td>
                                                <td>{item.name}</td>
                                                <td>{item.age}</td>
                                                <td>
                                                    {item.isActive === 1 ? (
                                                        <span className="badge bg-success">Active</span>
                                                    ) : (
                                                        <span className="badge bg-danger">Inactive</span>
                                                    )}
                                                </td>
                                                <td colSpan={2}>
                                                    <button
                                                        className="btn btn-warning btn-sm me-2"
                                                        onClick={() => handleEdit(item)}
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDelete(item)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>)
                                    }) : "Loading"

                                }


                            </tbody>
                        </table>
                        {show && (
                            <div className="modal d-block" tabIndex={-1} style={{ background: "rgba(0,0,0,0.5)" }}>
                                <div className="modal-dialog">
                                    <div className="modal-content rounded-4 shadow">
                                        <div className="modal-header bg-primary text-white">
                                            <h5 className="modal-title">
                                                Edit Employee
                                            </h5>
                                        </div>

                                        <div className="modal-body">
                                            <input
                                                className="form-control mb-2"
                                                value={selectedEmployee?.name || ""}
                                                onChange={(e) =>
                                                    setSelectedEmployee((prev) =>
                                                        prev ? { ...prev, name: e.target.value } : prev
                                                    )
                                                }
                                            />

                                            <input
                                                className="form-control mb-2"
                                                value={selectedEmployee?.age || ""}
                                                onChange={(e) =>
                                                    setSelectedEmployee((prev) =>
                                                        prev ? { ...prev, age: Number(e.target.value) } : prev
                                                    )
                                                }
                                            />

                                            <div className="mb-2">
                                                <input
                                                    type="checkbox"
                                                    checked={selectedEmployee?.isActive === 1}
                                                    onChange={(e) =>
                                                        setSelectedEmployee((prev) =>
                                                            prev
                                                                ? { ...prev, isActive: e.target.checked ? 1 : 0 }
                                                                : prev
                                                        )
                                                    }
                                                />
                                                <label> Active</label>
                                            </div>
                                        </div>

                                        <div className="modal-footer">
                                            <button className="btn btn-secondary">
                                                Cancel
                                            </button>

                                            <button className="btn btn-success">
                                                Update Employee
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}
                    </Fragment>
                </div>
            </div>
        </div>

    );
};

export default Crud;