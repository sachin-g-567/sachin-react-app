import {useState} from "react"
function LoginForm({ onLoginSuccess }){
	const [form, setForm] = useState({email: "", password: ""});
	const [error, setError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	
	function handleChange(e){
		setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
	}
	async function handleSubmit(e){
		e.preventDefault();
		setError("");
		setSubmitting(true);
		try{
			const res = await fetch("https://dummyjson.com/auth/login",{
				method :"POST",
				headers:{"content-type":"application/json"},
				body: JSON.stringify({
					username: form.email,
					password: form.password,
				}),	
			});	
			
			const data = await res.json();
			if(!res.ok){
				throw new Error(data.message || "Invalid credentials");
			}
			
			localStorage.setItem("token",data.accessToken);
			onLoginSuccess?.(data);
			
		}catch(err){
			setError(err.message);
		}finally{
			setSubmitting(false);
		}
	}

	return (<form onSubmit={handleSubmit}>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input name="email" type="text" value={form.email} onChange={handleChange} placeholder="Username (e.g. emilys)" required />
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required />
      <button type="submit" disabled={submitting}>{submitting ? "Signing in..." : "Login"}</button>
    </form>);
}

export default LoginForm;