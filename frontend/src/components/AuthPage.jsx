import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, loginUser } from '../api/leadsApi'

function AuthPage({ initialMode = "login", onAuthSuccess }) {
    const [isRegister, setIsRegister] = useState(initialMode === "register");
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        setIsRegister(initialMode === "register");
        setError('');
    }, [initialMode]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = isRegister ? await registerUser(formData) : await loginUser({ email: formData.email, password: formData.password });

            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            onAuthSuccess(res.data.user);
            navigate('/', { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const handleDemoLogin = async () => {
        setError('');
        setLoading(true);
        try {
            const res = await loginUser({
                email: 'demo@leadflow.com',
                password: 'password#123'
            });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            onAuthSuccess(res.data.user);
            navigate('/', { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Demo Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: "#E6F4FD" }}>
            <div className="dashboard-card p-4 w-100" style={{ maxWidth: '400px', backgroundColor: "#F8FAFC", borderColor: "#D6EAF8", borderRadius: '10px' }}>
                <div className="mb-4">
                    <h4 className="fw-bold mb-1" style={{ color: '#07A1ed' }}>
                        LeadFlow <span className="text-muted fw-normal fs-6">CRM</span>
                    </h4>
                    <p className="text-muted small mb-0">
                        {isRegister ? `Create an Account to manage leads` : 'Sign in your dashboard'}
                    </p>
                </div>
                {error && <div className="alert alert-danger py-2 small">{error}</div>}

                <form onSubmit={handleSubmit}>
                    {isRegister && (
                        <div className="mb-3">
                            <label className="form-label small fw-medium"> Full Name</label>
                            <input type="text" name="name" className="form-control" placeholder="Enter Your name" value={formData.name} onChange={handleChange} required />
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label small fw-medium"> Email Address</label>
                        <input type="email" name="email" className="form-control" placeholder="name@company.com" value={formData.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-4">
                        <label className="form-label small fw-medium"> Password</label>
                        <input type="password" name="password" className="form-control" placeholder="Minimum 6 characters" value={formData.password} onChange={handleChange} required minLength={6} />
                    </div>
                    <button style={{ backgroundColor: "#07A1ED", color: "#fff", border: "none" }} type="submit" className="btn btn-indigo w-100 py-2 fw-medium" disabled={loading}>{loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}</button>
                </form>
                {!isRegister && (
                    <>
                        <div className="d-flex align-items-center my-3">
                            <hr className="flex-grow-1 m-0" />
                            <span className="px-2 text-muted small">or</span>
                            <hr className="flex-grow-1 m-0" />
                        </div>
                        <button type="button" className="btn w-100 py-2 fw-medium" style={{ backgroundColor: '#fff', color: '#07A1ED', border: '1px solid #07A1ED' }} onClick={handleDemoLogin} disabled={loading}>Try Demo Account</button>
                    </>
                )}
                <div className="text-center mt-3">
                    <button
                        type="button"
                        className="btn btn-link btn-sm text-decoration-none text-muted"
                        onClick={() => { setError(''); navigate(isRegister ? '/login' : '/register') }}
                    >
                        {isRegister ? (
                            <>
                                Already have an account?{" "}
                                <span style={{ color: "#07A1ED", fontWeight: 500 }}>Sign in</span>
                            </>
                        ) : (
                            <>
                                Dont have an account?{" "}
                                <span style={{ color: "#07A1ED", fontWeight: 500 }}>Register</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div >
    );

}
export default AuthPage;