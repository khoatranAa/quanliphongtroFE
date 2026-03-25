import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Vui lòng nhập đầy đủ Email và Mật khẩu.');
            return;
        }

        setIsLoading(true);

        // Giả lập gọi API delay 800ms
        setTimeout(() => {
            setIsLoading(false);

            // Check admin account
            const isAdmin = email === 'admin@gmail.com' && password === '123123';

            // Check room accounts
            const storedAccounts = JSON.parse(localStorage.getItem('stayhub_accounts') || '{}');
            const matchingAccount = Object.values(storedAccounts).find(acc => acc.email === email && acc.password === password);

            if (isAdmin || matchingAccount) {
                const mockResponse = {
                    expires_in: "60s",
                    status: "success",
                    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjk5OSwiaWF0IjoxNzEzNDU2Nzg5LCJleHAiOjE3MTM0NTY4NDl9.xyz123mock_signature_stayhub"
                };
                // Lưu token giả vào localStorage
                localStorage.setItem('stayhub_token', mockResponse.token);
                localStorage.setItem('stayhub_token_exp', Date.now() + 60000); // Hết hạn sau 60s

                if (onLoginSuccess) {
                    onLoginSuccess();
                }
            } else {
                setError('Tài khoản hoặc mật khẩu không đúng. Vui lòng kiểm tra lại!');
            }
        }, 800);
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1 className="brand-title">StayHup</h1>
                <p className="subtitle">Welcome to your premium stay</p>

                <form onSubmit={handleSubmit} className="login-form">
                    {error && (
                        <div style={{ color: '#b91c1c', backgroundColor: '#fef2f2', border: '1px solid #fca5a5', padding: '12px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px', fontWeight: '500' }}>
                            {error}
                        </div>
                    )}

                    <div className="input-group">
                        <label htmlFor="email">Email đăng nhập</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isLoading}
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Mật khẩu</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Nhập mật khẩu"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>

                    <button type="submit" className="login-button" disabled={isLoading} style={{ opacity: isLoading ? 0.7 : 1 }}>
                        {isLoading ? 'Đang xác thực...' : 'Đăng nhập'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
