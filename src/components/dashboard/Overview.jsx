import React from 'react';

const Overview = ({ rooms, occupiedCount, occRate }) => {
    return (
        <>
            <div className="topbar-modern" style={{ marginBottom: '24px' }}><h1 className="page-title">Tổng quan hệ thống</h1></div>
            <div className="content-card-modern" style={{ padding: 0, overflow: 'hidden', position: 'relative', minHeight: '500px', display: 'flex', alignItems: 'flex-end' }}>
                <img
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop"
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
                    alt="Phòng trọ văn minh"
                />
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(17,24,39,0.95) 0%, rgba(17,24,39,0.4) 60%, rgba(17,24,39,0) 100%)', zIndex: 1 }}></div>

                <div style={{ position: 'relative', zIndex: 2, padding: '48px', color: 'white', width: '100%' }}>
                    <div style={{ display: 'inline-block', padding: '6px 16px', backgroundColor: 'var(--primary-color)', borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '20px' }}>
                        ✨ MÔ HÌNH KIỂU MẪU
                    </div>
                    <h2 style={{ fontSize: '42px', fontWeight: '800', marginBottom: '16px', letterSpacing: '-1px' }}>Khu Trọ Văn Minh - An Toàn - Sạch Sẽ</h2>
                    <p style={{ fontSize: '17px', color: '#d1d5db', maxWidth: '650px', lineHeight: '1.7', marginBottom: '32px' }}>
                        Hệ thống quản lý thông minh StayHub giúp số hóa hoàn toàn trải nghiệm thuê phòng. Chúng tôi cam kết mang lại không gian sống hiện đại, an ninh đa lớp và môi trường cộng đồng tôn trọng, văn minh nhất cho mọi khách hàng.
                    </p>

                    <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                        <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ fontSize: '13px', color: '#9ca3af', textTransform: 'uppercase', fontWeight: '600' }}>Tổng số phòng</div>
                            <div style={{ fontSize: '28px', fontWeight: '700', color: 'white', marginTop: '4px' }}>{rooms.length} <span style={{ fontSize: '16px', fontWeight: '400', color: '#9ca3af' }}>phòng</span></div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ fontSize: '13px', color: '#9ca3af', textTransform: 'uppercase', fontWeight: '600' }}>Tỷ lệ lấp đầy</div>
                            <div style={{ fontSize: '28px', fontWeight: '700', color: '#10b981', marginTop: '4px' }}>{occRate}<span style={{ fontSize: '16px', fontWeight: '400', color: '#9ca3af' }}>%</span></div>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', padding: '16px 24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <div style={{ fontSize: '13px', color: '#9ca3af', textTransform: 'uppercase', fontWeight: '600' }}>Đánh giá cư dân</div>
                            <div style={{ fontSize: '28px', fontWeight: '700', color: '#f59e0b', marginTop: '4px' }}>4.9/5 <span style={{ fontSize: '20px' }}>⭐</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Overview;
