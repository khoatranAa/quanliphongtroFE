import React from 'react';
import { Zap, X, Plus, Trash2 } from 'lucide-react';
import { formatNumber } from '../../utils/formatters';

const GeneralSettings = ({ settingsInfo, setSettingsInfo, newAmenity, setNewAmenity, handleAddAmenity, handleRemoveAmenity, handleServiceChange, handleRemoveService, handleAddService }) => {
    return (
        <>
            <div className="topbar-modern" style={{ marginBottom: '16px' }}><div className="flex-col"><h1 className="page-title">Cài đặt chung</h1></div></div>
            <div className="settings-grid">
                <div className="settings-card">
                    <h3 className="settings-subtitle">Đơn giá Thu Tiền</h3>
                    <div className="st-input-group"><label className="st-label" style={{ color: '#f59e0b' }}><Zap size={14} /> ĐƠN GIÁ ĐIỆN (VNĐ/KWH)</label><input className="form-input" value={formatNumber(settingsInfo.elecPrice)} onChange={e => setSettingsInfo({ ...settingsInfo, elecPrice: e.target.value.replace(/\D/g, '') })} /></div>
                    <div className="st-input-group" style={{ marginTop: '24px' }}><label className="st-label" style={{ color: '#3b82f6' }}><Zap size={14} style={{ transform: 'rotate(180deg)' }} /> ĐƠN GIÁ NƯỚC (VNĐ/M³)</label><input className="form-input" value={formatNumber(settingsInfo.waterPrice)} onChange={e => setSettingsInfo({ ...settingsInfo, waterPrice: e.target.value.replace(/\D/g, '') })} /></div>
                </div>
                <div className="settings-card">
                    <h3 className="settings-subtitle">Bộ thẻ Tiện Ích Phòng (Tags)</h3>
                    <div className="tags-container" style={{ maxWidth: '100%', marginBottom: '24px' }}>{settingsInfo.amenities.map((tag, i) => <div key={i} className="amenity-tag">{tag} <button className="remove-tag" onClick={() => handleRemoveAmenity(tag)}><X size={12} /></button></div>)}</div>
                    <div className="add-tag-box"><input className="form-input" placeholder="VD: Cửa vân tay..." value={newAmenity} onChange={e => setNewAmenity(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAddAmenity()} /><button className="action-btn" onClick={handleAddAmenity}>+ Thêm</button></div>
                </div>
            </div>
            <div className="settings-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '24px 24px 12px 24px' }}><h3 className="settings-subtitle" style={{ marginBottom: '8px' }}>Các Dịch Vụ Thu Bổ Sung (Rác, Wifi, Giữ xe...)</h3></div>
                <div className="data-table" style={{ borderTop: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr auto', gap: '12px', padding: '12px 24px', backgroundColor: '#fff', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)' }}><div>TÊN DỊCH VỤ</div><div>ĐƠN GIÁ MẶC ĐỊNH</div><div>TÍNH THEO / ĐƠN VỊ</div><div style={{ textAlign: 'right' }}>XÓA</div></div>
                    {settingsInfo.services.map(svc => (
                        <div className="add-service-row" key={svc.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr 1.5fr auto', gap: '12px', padding: '8px 24px', alignItems: 'center' }}>
                            <input className="form-input" value={svc.name} placeholder="Nhập tên..." onChange={e => handleServiceChange(svc.id, 'name', e.target.value)} />
                            <input className="form-input" value={formatNumber(svc.price)} placeholder="0" onChange={e => handleServiceChange(svc.id, 'price', e.target.value.replace(/\D/g, ''))} />
                            <select className="form-input" value={svc.unit} onChange={e => handleServiceChange(svc.id, 'unit', e.target.value)}><option value="Trọn gói / Phòng">Trọn gói / Phòng</option><option value="Người">Người</option><option value="Tháng">Tháng</option></select>
                            <button className="icon-btn danger" style={{ padding: '8px' }} onClick={() => handleRemoveService(svc.id)}><Trash2 size={16} /></button>
                        </div>
                    ))}
                </div>
                <div style={{ padding: '16px 24px', backgroundColor: '#fff', borderTop: '1px solid var(--border-color)' }}><button className="action-btn" onClick={handleAddService}><Plus size={16} /> Thêm dòng mới</button></div>
            </div>
        </>
    );
};

export default GeneralSettings;
