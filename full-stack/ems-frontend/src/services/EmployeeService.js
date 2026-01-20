import axios from "axios";

const RESt_API_BASED_URL = "http://localhost:8081/api/employees";

export const listEmployees =()=>  axios.get(RESt_API_BASED_URL);

export const createEmployee = (employee) => axios.post(RESt_API_BASED_URL, employee);

export const getEmployee =(employeeId)=> axios.get(RESt_API_BASED_URL + '/' + employeeId);

export const updateEmployee = (employeeId, employee)=> axios.put(RESt_API_BASED_URL + '/' + employeeId, employee);

export const deleteEmployee =(employeeId)=> axios.delete(RESt_API_BASED_URL + '/'+ employeeId);


