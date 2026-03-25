import React from 'react';
import { Plus, Key, Trash2 } from 'lucide-react';
import { formatNumber, getStatusClass } from '../../utils/formatters';

const RoomList = ({ rooms, openModal, openAccountModal, handleStatusChange, handleDeleteRoom }) => {
    return (
        <>
            <div className="topbar-modern">
                <h1 className="page-title">Danh sách Phòng</h1>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="action-btn" onClick={() => openAccountModal()}><Key size={16} /> Cấp tài khoản</button>
                    <button className="action-btn primary" onClick={() => openModal('addRoom')}><Plus size={16} /> Thêm phòng mới</button>
                </div>
            </div>
            <div className="content-card-modern">
                <table className="data-table">
                    <thead><tr><th>TÊN PHÒNG</th><th>TRẠNG THÁI (NHẤP ĐỔI)</th><th>TIỆN ÍCH (TAGS)</th><th>GIỚI HẠN NGƯỜI</th><th>GIÁ CƠ BẢN</th><th style={{ textAlign: 'right' }}>THAO TÁC</th></tr></thead>
                    <tbody>
                        {rooms.map(room => (
                            <tr key={room.id}>
                                <td className="font-semibold">{room.name}</td>
                                <td><select className={`status-badge ${getStatusClass(room.status)}`} style={{ appearance: 'none', border: 'none', outline: 'none', cursor: 'pointer' }} value={room.status} onChange={(e) => handleStatusChange(room.id, e.target.value)}><option value="Trống">Trống</option><option value="Đang ở">Đang ở</option><option value="Đang sửa chữa">Đang sửa chữa</option></select></td>
                                <td><div className="tags-container" style={{ maxWidth: '300px' }}>{room.amenities.map((a, i) => <span key={i} className="amenity-tag" style={{ padding: '4px 8px' }}>{a}</span>)}</div></td>
                                <td><div className="flex-col"><span className="text-sm">Chuẩn: <strong>{room.minLimit} - {room.maxLimit} người</strong></span><span className="text-xs text-muted">Vượt mức: {formatNumber(room.overloadPrice)} đ/ng</span></div></td>
                                <td className="font-semibold">{formatNumber(room.price)} đ</td>
                                <td style={{ textAlign: 'right' }}>
                                    <button className="icon-btn danger" title="Xóa phòng" onClick={() => handleDeleteRoom(room.id)}><Trash2 size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default RoomList;
