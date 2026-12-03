import { useState, useEffect } from "react";
import { Job, JobStatus } from "./types";
import { SyntheticEvent } from "react";
function App() {

  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem("my_jobs")
    if (saved) 
      return JSON.parse(saved)
    return[]
  })
  useEffect(()=> {
    localStorage.setItem("my_jobs", JSON.stringify(jobs))
  },
  [jobs])

    const [company, setCompany] = useState("")
    const [role, setRole] = useState("")
    const [status, setStatus] = useState<JobStatus>("Applied")

    const handleAdd=(e: SyntheticEvent)=> {
      e.preventDefault()
      if(company.trim() === "" || role.trim() === "")
        return
      const newJob: Job = {
        id: Date.now(),
        company,
        role,
        status,
        date: new Date().toLocaleDateString()
      }
       setJobs([newJob, ...jobs])
       setCompany("")
       setRole("")
    }

    const handleDelete=(id: number)=> {
      setJobs(jobs.filter((job) => job.id !== id))
    }

    const handleStatusChange=(id: number, newStatus: JobStatus)=> {
      setJobs(jobs.map((job) => {
        if(job.id === id)
          return {...job, status: newStatus}
        return job
      }))
    }


    const [filter, setFilter] = useState<JobStatus | "All">("All")
    const visibleJobs = jobs.filter((job) => {
      if(filter==="All")
        return true
        return job.status === filter
    })

    const totalCount = jobs.length
    const appliedCount = jobs.filter((job) => job.status === "Applied").length
    const interviewCount = jobs.filter((job) => job.status === "Interview").length
    const offerCount = jobs.filter((job) => job.status === "Offer").length

  return(
    <div className="app-container">
      <h1>Career Tracker</h1>
      <div className="stats">
        <div>Total: {totalCount}</div>
        <div>Applied: {appliedCount}</div>
        <div>Interviews: {interviewCount}</div>
        <div>Offers: {offerCount}</div>
      </div>
      <div className="filters">
        <button onClick={()=> setFilter("All")}>All</button>
        <button onClick={()=> setFilter("Applied")}>Applied</button>
        <button onClick={()=> setFilter("Interview")}>Interview</button>
        <button onClick={()=> setFilter("Offer")}>Offer</button>
        <button onClick={()=> setFilter("Rejected")}>Rejected</button>
      </div>
      <form className="job-form" onSubmit={handleAdd}>
        <input 
        type="text"
        placeholder="Company (e.g. EPAM)"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        />
        <input 
        type="text"
        placeholder="Role (e.g. Frontend Dev)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        />
        <select 
        value={status}
        onChange={(e) => setStatus(e.target.value as JobStatus)}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <button type="submit">Add Job</button>
      </form>
      
      {visibleJobs.map((job)=> 
      <div className="job-card" key={job.id}>
        <div className="job-info">
          <strong>{job.company}</strong> 
          <span>{job.role}</span>
        </div> 

      <div className="job-actions">
      <select 
      value={job.status}
      onChange={(e) => handleStatusChange(job.id, e.target.value as JobStatus)}
      >
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      <span>{job.date}</span>
      
      <button  className="delete-btn" onClick={() => handleDelete(job.id)}>Delete</button>
      </div>
  
      </div>
      )}
    </div>
  )
}
export default App