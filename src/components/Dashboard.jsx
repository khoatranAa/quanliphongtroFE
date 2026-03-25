import React, { useState, useMemo } from 'react';
import './Dashboard.css';
import {
    Home, Bed, Users, Zap, FileText, Wrench, Settings,
    LogOut, Plus, Trash2, Edit3, Key, UserMinus, Calendar, X
} from 'lucide-react';

// Import sub-components
import Overview from './dashboard/Overview';
import RoomList from './dashboard/RoomList';
import TenantList from './dashboard/TenantList';
import UtilityManagement from './dashboard/UtilityManagement';
import InvoiceManagement from './dashboard/InvoiceManagement';
import IssueTracker from './dashboard/IssueTracker';
import GeneralSettings from './dashboard/GeneralSettings';

// Import utils
import { formatNumber, parseNumber, getStatusClass } from '../utils/formatters';

const Dashboard = ({ onLogout }) => {
    const [activeTab, setActiveTab] = useState('overview');

    const menuItems = [
        { id: 'overview', label: 'Tổng quan', icon: <Home size={20} /> },
        { id: 'rooms', label: 'Phòng trọ', icon: <Bed size={20} /> },
        { id: 'tenants', label: 'Người thuê', icon: <Users size={20} /> },
        { id: 'utilities', label: 'Chỉ số Điện Nước', icon: <Zap size={20} /> },
        { id: 'invoices', label: 'Hóa đơn', icon: <FileText size={20} /> },
        { id: 'issues', label: 'Yêu cầu & Sự cố', icon: <Wrench size={20} /> },
        { id: 'settings', label: 'Cài đặt chung', icon: <Settings size={20} /> },
    ];

    // ================= STATE DATA =================
    const [rooms, setRooms] = useState([
        { id: 1, name: 'Phòng KHOA', status: 'Đang ở', amenities: ['Có gác', 'Vòi sen', 'Máy lạnh', 'Tủ lạnh', 'Khu bếp', 'Cửa sổ thông gió', 'Cửa vân tay'], minLimit: 1, maxLimit: 2, overloadPrice: 200000, price: 2500000 },
        { id: 2, name: 'Phòng D03', status: 'Đang sửa chữa', amenities: ['Ban công', 'Cửa sổ thông gió', 'Có gác', 'Máy giặt'], minLimit: 1, maxLimit: 2, overloadPrice: 200000, price: 2400000 },
        { id: 3, name: 'Phòng D02', status: 'Đang ở', amenities: ['Cửa sổ thông gió', 'Khu bếp', 'Ban công'], minLimit: 1, maxLimit: 1, overloadPrice: 200000, price: 2000000 },
        { id: 4, name: 'Phòng D01', status: 'Trống', amenities: ['Có gác', 'Cửa sổ thông gió', 'Khu bếp', 'Vòi sen'], minLimit: 1, maxLimit: 2, overloadPrice: 200000, price: 2200000 },
    ]);

    const [tenants, setTenants] = useState([
        { id: 1, name: 'Ngọc Khánh', phone: '0982312992', cccd: '872381723', room: 'Phòng KHOA', peopleCount: 3, expiry: '2027-03-22', from: '2026-03-22', deposit: 2000000 },
        { id: 2, name: 'Phát Hoàng', phone: '092738123', cccd: '384792739187', room: 'Phòng D02', peopleCount: 1, expiry: '2027-03-21', from: '2026-03-21', deposit: 1500000 },
    ]);

    const [utilities, setUtilities] = useState([
        { id: 1, room: 'Phòng KHOA', elecUsage: 123, elecOld: 5000, elecNew: 5123, waterUsage: 7, waterOld: 678, waterNew: 685, date: '2026-03-22' },
    ]);

    const [invoices, setInvoices] = useState([
        { id: 1, room: 'Phòng KHOA', status: 'Chờ thanh toán', total: 3850500, details: { room: 2700000, elec: 430500, water: 140000, service: 380000 } },
    ]);


    // ================= DYNAMIC ACTIONS =================
    const handleDeleteRoom = (id) => {
        if (window.confirm('Bạn có chắc chắn muốn xóa phòng này?')) setRooms(rooms.filter(r => r.id !== id));
    };

    const handleStatusChange = (id, newStatus) => {
        setRooms(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    };

    const handleInvoiceStatusChange = (id, newStatus) => {
        setInvoices(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
    };

    // ================= SETTINGS STATE =================
    const [settingsInfo, setSettingsInfo] = useState({
        elecPrice: '3500',
        waterPrice: '20000',
        amenities: ['Có gác', 'Khu bếp', 'Cửa sổ thông gió', 'Vòi sen', 'Ban công', 'Máy lạnh', 'Tủ lạnh', 'Máy giặt', 'Cửa vân tay'],
        services: [
            { id: 1, name: 'Rác sinh hoạt', price: '30000', unit: 'Trọn gói / Phòng' },
            { id: 2, name: 'Wifi cáp quang', price: '100000', unit: 'Trọn gói / Phòng' },
            { id: 3, name: 'Giữ xe', price: '100000', unit: 'Người' }
        ]
    });
    const [newAmenity, setNewAmenity] = useState('');

    const handleAddAmenity = () => {
        if (newAmenity.trim() !== '') {
            setSettingsInfo(prev => ({ ...prev, amenities: [...prev.amenities, newAmenity.trim()] }));
            setNewAmenity('');
        }
    };
    const handleRemoveAmenity = (tag) => setSettingsInfo(prev => ({ ...prev, amenities: prev.amenities.filter(a => a !== tag) }));
    const handleServiceChange = (id, field, value) => {
        setSettingsInfo(prev => ({ ...prev, services: prev.services.map(s => s.id === id ? { ...s, [field]: value } : s) }));
    };
    const handleRemoveService = (id) => setSettingsInfo(prev => ({ ...prev, services: prev.services.filter(s => s.id !== id) }));
    const handleAddService = () => {
        const newId = settingsInfo.services.length > 0 ? Math.max(...settingsInfo.services.map(s => s.id)) + 1 : 1;
        setSettingsInfo(prev => ({ ...prev, services: [...prev.services, { id: newId, name: '', price: '0', unit: 'Trọn gói / Phòng' }] }));
    };

    // ================= MODAL STATE =================
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('');
    const [editingTenantId, setEditingTenantId] = useState(null);

    /* Modal Form Data */
    const [newRoomData, setNewRoomData] = useState({ name: '', amenities: [], minLimit: 1, maxLimit: 2, price: 0 });
    const [newTenantData, setNewTenantData] = useState({ name: '', phone: '', cccd: '', room: '', peopleCount: 1, expiry: '', from: '', deposit: 0 });

    // Utilities Data
    const currentDate = new Date().toISOString().split('T')[0];
    const [newUtilData, setNewUtilData] = useState({ room: '', elecOld: '', elecNew: '', waterOld: '', waterNew: '', date: currentDate });

    // Invoice Data
    const [newInvoiceData, setNewInvoiceData] = useState({
        room: '',
        selectedServices: [],
        applyExtraPerson: false,
        extraPeopleCount: 1,
        extraPersonPrice: 300000
    });

    // Account Data
    const [roomAccounts, setRoomAccounts] = useState(() => {
        const saved = localStorage.getItem('stayhub_accounts');
        return saved ? JSON.parse(saved) : {};
    });
    const [newAccountData, setNewAccountData] = useState({ roomId: null, roomName: '', email: '', displayName: '', password: '' });

    // Helpers to calculate util difference
    const calcUsage = (oldV, newV) => {
        const o = Number(parseNumber(oldV)) || 0;
        const n = Number(parseNumber(newV)) || 0;
        return Math.max(0, n - o);
    };

    // Auto-calculate invoice details
    const activeInvoiceDetails = useMemo(() => {
        if (!newInvoiceData.room) return null;

        // Find Room
        const room = rooms.find(r => r.name === newInvoiceData.room);
        const roomPrice = room ? room.price : 0;

        // Find Tenant for people count (if service is per person)
        const tenant = tenants.find(t => t.room === newInvoiceData.room);
        const peopleCount = tenant ? tenant.peopleCount : 1;

        // Find Latest Utility Reading
        // Assuming the latest is the one appearing last in the array for that room
        const roomUtils = utilities.filter(u => u.room === newInvoiceData.room);
        const latestUtil = roomUtils[roomUtils.length - 1];

        const elecPrice = Number(parseNumber(settingsInfo.elecPrice)) || 3500;
        const waterPrice = Number(parseNumber(settingsInfo.waterPrice)) || 20000;

        const elecCost = latestUtil ? latestUtil.elecUsage * elecPrice : 0;
        const waterCost = latestUtil ? latestUtil.waterUsage * waterPrice : 0;

        // Calculate Services
        let serviceCost = 0;
        newInvoiceData.selectedServices.forEach(svcId => {
            const svc = settingsInfo.services.find(s => s.id === svcId);
            if (svc) {
                const sPrice = Number(parseNumber(svc.price)) || 0;
                if (svc.unit === 'Người') {
                    serviceCost += (sPrice * peopleCount);
                } else {
                    serviceCost += sPrice; // Trọn gói hoặc Tháng
                }
            }
        });

        // Phụ thu người (Manual Toggle)
        let overloadCost = 0;
        if (newInvoiceData.applyExtraPerson) {
            overloadCost = newInvoiceData.extraPeopleCount * newInvoiceData.extraPersonPrice;
        }

        const roomTotal = roomPrice + overloadCost;
        const total = roomTotal + elecCost + waterCost + serviceCost;

        return {
            roomCost: roomTotal,
            overloadCost: overloadCost, // Just for display reference if needed
            elecCost,
            waterCost,
            serviceCost,
            total,
            elecUsage: latestUtil ? latestUtil.elecUsage : 0,
            waterUsage: latestUtil ? latestUtil.waterUsage : 0
        };

    }, [newInvoiceData.room, newInvoiceData.selectedServices, rooms, tenants, utilities, settingsInfo]);

    const openModal = (type) => {
        setModalType(type);
        setEditingTenantId(null); // Reset editing state
        const rentedRooms = rooms.filter(r => r.status === 'Đang ở');
        const defaultRentedRoom = rentedRooms[0]?.name || '';

        if (type === 'addRoom') {
            setNewRoomData({ name: '', amenities: [], minLimit: 1, maxLimit: 2, price: 0 });
        } else if (type === 'addTenant') {
            const availableRooms = rooms.filter(r => r.status === 'Trống');
            setNewTenantData({ name: '', phone: '', cccd: '', room: availableRooms[0]?.name || rooms[0]?.name, peopleCount: 1, expiry: '', from: currentDate, deposit: 0 });
        } else if (type === 'addUtil') {
            setNewUtilData({ room: defaultRentedRoom, elecOld: '', elecNew: '', waterOld: '', waterNew: '', date: currentDate });
        } else if (type === 'addInvoice') {
            setNewInvoiceData({ room: defaultRentedRoom, selectedServices: [], applyExtraPerson: false, extraPeopleCount: 1, extraPersonPrice: 300000 });
        } else if (type === 'issueAccount') {
            // room name is passed via type-specific logic if needed, but easier to pass room object to openModal
        }
        setIsModalOpen(true);
    };

    const handleEditTenant = (tenant) => {
        setNewTenantData({
            name: tenant.name,
            phone: tenant.phone,
            cccd: tenant.cccd,
            room: tenant.room,
            peopleCount: tenant.peopleCount,
            expiry: tenant.expiry,
            from: tenant.from,
            deposit: tenant.deposit
        });
        setEditingTenantId(tenant.id);
        setModalType('addTenant');
        setIsModalOpen(true);
    };

    const openAccountModal = (room = null) => {
        const rId = room ? room.id : (rooms[0]?.id || null);
        const rName = room ? room.name : (rooms[0]?.name || '');
        const existing = roomAccounts[rId] || { email: '', displayName: rName, password: '' };
        setNewAccountData({ roomId: rId, roomName: rName, ...existing });
        setModalType('issueAccount');
        setIsModalOpen(true);
    };

    const closeModal = () => setIsModalOpen(false);

    const toggleServiceSelection = (svcId) => {
        setNewInvoiceData(prev => {
            if (prev.selectedServices.includes(svcId)) {
                return { ...prev, selectedServices: prev.selectedServices.filter(id => id !== svcId) };
            } else {
                return { ...prev, selectedServices: [...prev.selectedServices, svcId] };
            }
        });
    };

    // ================= SAVE ACTIONS =================
    const handleSaveRoom = () => {
        if (!newRoomData.name) return alert('Vui lòng nhập tên phòng!');
        setRooms([{ id: Date.now(), name: newRoomData.name, status: 'Trống', amenities: newRoomData.amenities, minLimit: Number(newRoomData.minLimit), maxLimit: Number(newRoomData.maxLimit), overloadPrice: 200000, price: Number(newRoomData.price) }, ...rooms]);
        closeModal();
    };

    const handleSaveTenant = () => {
        if (!newTenantData.name || !newTenantData.room) return alert('Vui lòng nhập đủ thông tin khách & chọn phòng!');

        if (editingTenantId) {
            const oldTenant = tenants.find(t => t.id === editingTenantId);
            if (oldTenant && oldTenant.room !== newTenantData.room) {
                // Return old room to 'Trống'
                setRooms(prev => prev.map(r => r.name === oldTenant.room ? { ...r, status: 'Trống' } : r));
                // Set new room to 'Đang ở'
                setRooms(prev => prev.map(r => r.name === newTenantData.room ? { ...r, status: 'Đang ở' } : r));
            }
            setTenants(prev => prev.map(t => t.id === editingTenantId ? { ...t, ...newTenantData, peopleCount: Number(newTenantData.peopleCount), deposit: Number(newTenantData.deposit) } : t));
            setEditingTenantId(null);
            alert('Cập nhật thông tin khách thuê thành công!');
        } else {
            setTenants([{ id: Date.now(), name: newTenantData.name, phone: newTenantData.phone, cccd: newTenantData.cccd, room: newTenantData.room, peopleCount: Number(newTenantData.peopleCount), expiry: newTenantData.expiry, from: newTenantData.from, deposit: Number(newTenantData.deposit) }, ...tenants]);
            setRooms(prev => prev.map(r => r.name === newTenantData.room ? { ...r, status: 'Đang ở' } : r));
            alert('Thêm khách thuê mới thành công!');
        }
        closeModal();
    };

    const handleSaveUtil = () => {
        if (!newUtilData.room) return alert('Vui lòng chọn phòng!');

        const eOld = Number(parseNumber(newUtilData.elecOld)) || 0;
        const eNew = Number(parseNumber(newUtilData.elecNew)) || 0;
        const wOld = Number(parseNumber(newUtilData.waterOld)) || 0;
        const wNew = Number(parseNumber(newUtilData.waterNew)) || 0;

        if (eNew < eOld) {
            return alert('LỖI: Số Điện Mới (' + formatNumber(eNew) + ') không thể nhỏ hơn Số Điện Cũ (' + formatNumber(eOld) + ') !');
        }
        if (wNew < wOld) {
            return alert('LỖI: Số Nước Mới (' + formatNumber(wNew) + ') không thể nhỏ hơn Số Nước Cũ (' + formatNumber(wOld) + ') !');
        }

        setUtilities([{
            id: Date.now(), room: newUtilData.room,
            elecOld: eOld, elecNew: eNew, elecUsage: eNew - eOld,
            waterOld: wOld, waterNew: wNew, waterUsage: wNew - wOld,
            date: newUtilData.date
        }, ...utilities]);
        closeModal();
    };

    const handleSaveInvoice = () => {
        if (!newInvoiceData.room || !activeInvoiceDetails) return alert('Vui lòng kiểm tra lại thông tin phòng!');
        const newInvoice = {
            id: Date.now(),
            room: newInvoiceData.room,
            status: 'Chờ thanh toán',
            total: activeInvoiceDetails.total,
            details: {
                room: activeInvoiceDetails.roomCost,
                elec: activeInvoiceDetails.elecCost,
                water: activeInvoiceDetails.waterCost,
                service: activeInvoiceDetails.serviceCost
            }
        };
        setInvoices([newInvoice, ...invoices]);
        closeModal();
    };

    const handleSaveAccount = () => {
        if (!newAccountData.roomId || !newAccountData.email || !newAccountData.password) return alert('Vui lòng chọn Phòng, nhập Email và Mật khẩu!');
        const updatedAccounts = {
            ...roomAccounts,
            [newAccountData.roomId]: {
                email: newAccountData.email,
                displayName: newAccountData.displayName,
                password: newAccountData.password
            }
        };
        setRoomAccounts(updatedAccounts);
        localStorage.setItem('stayhub_accounts', JSON.stringify(updatedAccounts));
        alert('Cấp tài khoản thành công!');
        closeModal();
    };


    // Kanban
    const [issues, setIssues] = useState([
        { id: 'i1', title: 'Cháy ổ điện', desc: 'Vừa nổ bếp ga', room: 'Phòng KHOA', tenant: 'Ngọc Khánh', priority: 'urgent', time: '22:32 22-03', status: 'processing' },
        { id: 'i2', title: 'Đèn bị hư', desc: 'Đèn tắm chớp nháy', room: 'Phòng KHOA', tenant: 'Ngọc Khánh', priority: 'medium', time: '22:32 22-03', status: 'done' },
    ]);
    const handleDragStart = (e, id) => { e.dataTransfer.setData('issueId', id); e.target.classList.add('dragging'); };
    const handleDragEnd = (e) => e.target.classList.remove('dragging');
    const handleDragOver = (e) => { e.preventDefault(); e.currentTarget.classList.add('drag-over'); };
    const handleDragLeave = (e) => e.currentTarget.classList.remove('drag-over');
    const handleDrop = (e, targetStatus) => {
        e.preventDefault(); e.currentTarget.classList.remove('drag-over');
        const id = e.dataTransfer.getData('issueId');
        if (id) setIssues(prev => prev.map(iss => iss.id === id ? { ...iss, status: targetStatus } : iss));
    };


    // ================= RENDERS =================
    const renderModal = () => {
        if (!isModalOpen) return null;

        return (
            <div className="modal-overlay" onMouseDown={closeModal}>
                <div className="modal-content-box" onMouseDown={e => e.stopPropagation()} style={{ maxWidth: '650px' }}>

                    {/* ADD ROOM MODAL */}
                    {modalType === 'addRoom' && (
                        <>
                            <div className="modal-header"><h2>Thêm phòng mới</h2><button className="modal-close" onClick={closeModal}><X size={20} /></button></div>
                            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                                <div className="form-group"><label>Tên phòng</label><input className="form-input" placeholder="VD: Phòng D01" value={newRoomData.name} onChange={e => setNewRoomData({ ...newRoomData, name: e.target.value })} autoFocus /></div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="form-group"><label>Số người tối thiểu</label><input type="number" className="form-input" min="1" value={newRoomData.minLimit} onChange={e => setNewRoomData({ ...newRoomData, minLimit: e.target.value })} /></div>
                                    <div className="form-group"><label>Số người tối đa</label><input type="number" className="form-input" min="1" value={newRoomData.maxLimit} onChange={e => setNewRoomData({ ...newRoomData, maxLimit: e.target.value })} /></div>
                                </div>
                                <div className="form-group"><label>Giá cơ bản (VNĐ)</label><input className="form-input" placeholder="0" value={formatNumber(newRoomData.price)} onChange={e => setNewRoomData({ ...newRoomData, price: parseNumber(e.target.value) })} /></div>
                                <div className="form-group" style={{ marginTop: '24px' }}>
                                    <label>Các tiện ích có sẵn</label>
                                    <div className="tags-container" style={{ maxWidth: '100%', gap: '8px' }}>
                                        {settingsInfo.amenities.map(amen => (
                                            <label key={amen} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: newRoomData.amenities.includes(amen) ? 'var(--primary-color)' : 'var(--neutral-bg)', color: newRoomData.amenities.includes(amen) ? '#fff' : 'var(--text-dark)', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>
                                                <input type="checkbox" style={{ display: 'none' }} checked={newRoomData.amenities.includes(amen)} onChange={() => { if (newRoomData.amenities.includes(amen)) setNewRoomData({ ...newRoomData, amenities: newRoomData.amenities.filter(a => a !== amen) }); else setNewRoomData({ ...newRoomData, amenities: [...newRoomData.amenities, amen] }); }} /> {amen}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer"><button className="action-btn" onClick={closeModal}>Hủy bỏ</button><button className="action-btn primary" onClick={handleSaveRoom}>Lưu phòng</button></div>
                        </>
                    )}

                    {/* ADD/EDIT TENANT MODAL */}
                    {modalType === 'addTenant' && (
                        <>
                            <div className="modal-header"><h2>{editingTenantId ? 'Sửa thông tin khách thuê' : 'Thêm hợp đồng mới'}</h2><button className="modal-close" onClick={closeModal}><X size={20} /></button></div>
                            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                                <div className="form-group"><label>Tên khách hàng</label><input className="form-input" placeholder="VD: Nguyễn Văn A" value={newTenantData.name} onChange={e => setNewTenantData({ ...newTenantData, name: e.target.value })} autoFocus /></div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="form-group"><label>Số điện thoại</label><input className="form-input" value={newTenantData.phone} onChange={e => setNewTenantData({ ...newTenantData, phone: e.target.value })} /></div>
                                    <div className="form-group"><label>CCCD / CMND</label><input className="form-input" value={newTenantData.cccd} onChange={e => setNewTenantData({ ...newTenantData, cccd: e.target.value })} /></div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="form-group">
                                        <label>Chọn phòng (Các phòng trống ưu tiên)</label>
                                        <select className="form-input" value={newTenantData.room} onChange={e => setNewTenantData({ ...newTenantData, room: e.target.value })}>
                                            {rooms.map(r => <option key={r.id} value={r.name}>{r.name} ({r.status})</option>)}
                                        </select>
                                    </div>
                                    <div className="form-group"><label>Số lượng người thuê</label><input type="number" className="form-input" min="1" value={newTenantData.peopleCount} onChange={e => setNewTenantData({ ...newTenantData, peopleCount: e.target.value })} /></div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div className="form-group"><label>Ngày bắt đầu</label><input type="date" className="form-input" value={newTenantData.from} onChange={e => setNewTenantData({ ...newTenantData, from: e.target.value })} /></div>
                                    <div className="form-group"><label>Ngày hết hạn</label><input type="date" className="form-input" value={newTenantData.expiry} onChange={e => setNewTenantData({ ...newTenantData, expiry: e.target.value })} /></div>
                                </div>
                                <div className="form-group"><label>Tiền cọc (VNĐ)</label><input className="form-input" value={formatNumber(newTenantData.deposit)} onChange={e => setNewTenantData({ ...newTenantData, deposit: parseNumber(e.target.value) })} /></div>
                            </div>
                            <div className="modal-footer"><button className="action-btn" onClick={closeModal}>Hủy bỏ</button><button className="action-btn primary" onClick={handleSaveTenant}>{editingTenantId ? 'Cập nhật' : 'Tạo hợp đồng'}</button></div>
                        </>
                    )}

                    {/* ADD UTILITY MODAL */}
                    {modalType === 'addUtil' && (
                        <>
                            <div className="modal-header"><h2>Ghi chỉ số Điện Nước</h2><button className="modal-close" onClick={closeModal}><X size={20} /></button></div>
                            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                                <div className="form-group">
                                    <label>Chọn phòng đang ở</label>
                                    <select className="form-input" value={newUtilData.room} onChange={e => setNewUtilData({ ...newUtilData, room: e.target.value })}>
                                        {rooms.filter(r => r.status === 'Đang ở').map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                                        {rooms.filter(r => r.status === 'Đang ở').length === 0 && <option value="">Không có phòng nào đang có khách</option>}
                                    </select>
                                </div>

                                <div style={{ padding: '16px', backgroundColor: '#fffbeb', borderRadius: '8px', marginBottom: '16px', border: '1px solid #fde68a' }}>
                                    <h4 style={{ margin: '0 0 12px 0', color: '#d97706', display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={16} /> Khai báo Số Điện</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', alignItems: 'center' }}>
                                        <div><label className="text-xs font-semibold">Cũ</label><input className="form-input" value={formatNumber(newUtilData.elecOld)} onChange={e => setNewUtilData({ ...newUtilData, elecOld: parseNumber(e.target.value) })} /></div>
                                        <div><label className="text-xs font-semibold">Mới</label><input className="form-input" value={formatNumber(newUtilData.elecNew)} onChange={e => setNewUtilData({ ...newUtilData, elecNew: parseNumber(e.target.value) })} /></div>
                                        <div><label className="text-xs font-semibold text-muted">Sử dụng (Tính tự động)</label><div style={{ fontSize: '18px', fontWeight: 'bold', color: '#b45309' }}>{calcUsage(newUtilData.elecOld, newUtilData.elecNew)} kWh</div></div>
                                    </div>
                                </div>

                                <div style={{ padding: '16px', backgroundColor: '#eff6ff', borderRadius: '8px', marginBottom: '16px', border: '1px solid #bfdbfe' }}>
                                    <h4 style={{ margin: '0 0 12px 0', color: '#2563eb', display: 'flex', alignItems: 'center', gap: '8px' }}><Zap size={16} style={{ transform: 'rotate(180deg)' }} /> Khai báo Số Nước</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', alignItems: 'center' }}>
                                        <div><label className="text-xs font-semibold">Cũ</label><input className="form-input" value={formatNumber(newUtilData.waterOld)} onChange={e => setNewUtilData({ ...newUtilData, waterOld: parseNumber(e.target.value) })} /></div>
                                        <div><label className="text-xs font-semibold">Mới</label><input className="form-input" value={formatNumber(newUtilData.waterNew)} onChange={e => setNewUtilData({ ...newUtilData, waterNew: parseNumber(e.target.value) })} /></div>
                                        <div><label className="text-xs font-semibold text-muted">Sử dụng (Tính tự động)</label><div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1d4ed8' }}>{calcUsage(newUtilData.waterOld, newUtilData.waterNew)} M³</div></div>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>Ngày chốt chỉ số</label>
                                    <input type="date" className="form-input" value={newUtilData.date} onChange={e => setNewUtilData({ ...newUtilData, date: e.target.value })} />
                                </div>
                            </div>
                            <div className="modal-footer"><button className="action-btn" onClick={closeModal}>Hủy bỏ</button><button className="action-btn primary" onClick={handleSaveUtil}>Lưu chỉ số</button></div>
                        </>
                    )}

                    {/* ADD INVOICE MODAL */}
                    {modalType === 'addInvoice' && (
                        <>
                            <div className="modal-header"><h2>Lập Hóa Đơn Mới</h2><button className="modal-close" onClick={closeModal}><X size={20} /></button></div>
                            <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>

                                <div className="form-group" style={{ marginBottom: '24px' }}>
                                    <label>Chọn phòng tính tiền</label>
                                    <select className="form-input" style={{ fontSize: '16px', fontWeight: 'bold', height: '48px' }} value={newInvoiceData.room} onChange={e => setNewInvoiceData({ ...newInvoiceData, room: e.target.value })}>
                                        {rooms.filter(r => r.status === 'Đang ở').map(r => <option key={r.id} value={r.name}>{r.name} - Trạng thái: Đang ở</option>)}
                                        {rooms.filter(r => r.status === 'Đang ở').length === 0 && <option value="">Không có phòng nào đang có khách</option>}
                                    </select>
                                </div>

                                {activeInvoiceDetails && (
                                    <div style={{ border: '1px solid var(--border-color)', borderRadius: '12px', overflow: 'hidden' }}>
                                        <div style={{ padding: '16px', backgroundColor: '#f8fafc', borderBottom: '1px solid var(--border-color)' }}>
                                            <h4 style={{ margin: 0, color: 'var(--text-dark)' }}>Bảng Kê Chi Phí Tự Động</h4>
                                        </div>

                                        <div style={{ padding: '16px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                <span className="text-muted">Tiền Phòng Cơ Bản:</span>
                                                <span className="font-semibold">{formatNumber(activeInvoiceDetails.roomCost - activeInvoiceDetails.overloadCost)} đ</span>
                                            </div>
                                            {activeInvoiceDetails.overloadCost > 0 && (
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', color: 'var(--warning-text)' }}>
                                                    <span>Phụ thu Vượt người:</span>
                                                    <span className="font-semibold">{formatNumber(activeInvoiceDetails.overloadCost)} đ</span>
                                                </div>
                                            )}

                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                                <span className="text-muted">Tiền Điện ({activeInvoiceDetails.elecUsage} kWh):</span>
                                                <span className="font-semibold">{formatNumber(activeInvoiceDetails.elecCost)} đ</span>
                                            </div>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                                                <span className="text-muted">Tiền Nước ({activeInvoiceDetails.waterUsage} M³):</span>
                                                <span className="font-semibold">{formatNumber(activeInvoiceDetails.waterCost)} đ</span>
                                            </div>

                                            <div style={{ borderTop: '1px dashed #cbd5e1', paddingTop: '16px', marginBottom: '12px' }}>

                                                <div style={{ marginBottom: '16px' }}>
                                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginBottom: '8px', fontWeight: 'bold' }}>
                                                        <input
                                                            type="checkbox"
                                                            checked={newInvoiceData.applyExtraPerson}
                                                            onChange={(e) => setNewInvoiceData({ ...newInvoiceData, applyExtraPerson: e.target.checked })}
                                                        />
                                                        <span style={{ color: '#d97706' }}>+ Phụ thu thêm người (Tùy chọn)</span>
                                                    </label>

                                                    {newInvoiceData.applyExtraPerson && (
                                                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingLeft: '24px' }}>
                                                            <div>
                                                                <label className="text-xs text-muted" style={{ marginBottom: '4px' }}>Số lượng (người):</label>
                                                                <input type="number" min="1" className="form-input" style={{ width: '90px', padding: '6px' }} value={newInvoiceData.extraPeopleCount} onChange={e => setNewInvoiceData({ ...newInvoiceData, extraPeopleCount: Number(e.target.value) || 1 })} />
                                                            </div>
                                                            <div>
                                                                <label className="text-xs text-muted" style={{ marginBottom: '4px' }}>Đơn giá (VNĐ):</label>
                                                                <input type="text" className="form-input" style={{ width: '130px', padding: '6px' }} value={formatNumber(newInvoiceData.extraPersonPrice)} onChange={e => setNewInvoiceData({ ...newInvoiceData, extraPersonPrice: Number(parseNumber(e.target.value)) })} />
                                                            </div>
                                                            <div style={{ marginLeft: 'auto', fontWeight: 'bold', color: '#b45309' }}>
                                                                = {formatNumber(newInvoiceData.extraPeopleCount * newInvoiceData.extraPersonPrice)} đ
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                <label className="font-semibold text-sm" style={{ display: 'block', marginBottom: '8px', borderTop: '1px dashed #cbd5e1', paddingTop: '12px' }}>Các dịch vụ đăng ký thêm (Tích chọn):</label>
                                                {settingsInfo.services.map(svc => (
                                                    <label key={svc.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', cursor: 'pointer' }}>
                                                        <input
                                                            type="checkbox"
                                                            checked={newInvoiceData.selectedServices.includes(svc.id)}
                                                            onChange={() => toggleServiceSelection(svc.id)}
                                                        />
                                                        <span>{svc.name} - <span className="text-muted text-sm">{formatNumber(svc.price)}đ / {svc.unit}</span></span>
                                                    </label>
                                                ))}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
                                                    <span className="text-muted">Tổng Phí DỊch Vụ:</span>
                                                    <span className="font-semibold">{formatNumber(activeInvoiceDetails.serviceCost)} đ</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div style={{ padding: '20px 16px', backgroundColor: '#ecfdf5', borderTop: '2px dashed #10b981', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#065f46' }}>TỔNG THANH TOÁN:</span>
                                            <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>{formatNumber(activeInvoiceDetails.total)} đ</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer"><button className="action-btn" onClick={closeModal}>Hủy bỏ</button><button className="action-btn primary" onClick={handleSaveInvoice}>Chốt Hóa Đơn</button></div>
                        </>
                    )}

                    {/* ISSUE ACCOUNT MODAL */}
                    {modalType === 'issueAccount' && (
                        <>
                            <div className="modal-header"><h2>Cấp tài khoản phòng</h2><button className="modal-close" onClick={closeModal}><X size={20} /></button></div>
                            <div className="modal-body">
                                <div className="form-group">
                                    <label>Chọn phòng</label>
                                    <select className="form-input" value={newAccountData.roomId || ''} onChange={e => {
                                        const rId = Number(e.target.value);
                                        const r = rooms.find(item => item.id === rId);
                                        const existing = roomAccounts[rId] || { email: '', displayName: r?.name || '', password: '' };
                                        setNewAccountData({ ...newAccountData, roomId: rId, roomName: r?.name || '', ...existing });
                                    }}>
                                        <option value="" disabled>-- Chọn phòng cần cấp --</option>
                                        {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Tên đăng nhập (Email)</label>
                                    <input className="form-input" placeholder="example@gmail.com" value={newAccountData.email} onChange={e => setNewAccountData({ ...newAccountData, email: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Tên người dùng (Hiển thị)</label>
                                    <input className="form-input" placeholder="VD: Anh Khoa" value={newAccountData.displayName} onChange={e => setNewAccountData({ ...newAccountData, displayName: e.target.value })} />
                                </div>
                                <div className="form-group">
                                    <label>Mật khẩu</label>
                                    <input className="form-input" type="password" placeholder="••••••" value={newAccountData.password} onChange={e => setNewAccountData({ ...newAccountData, password: e.target.value })} />
                                </div>
                                <p className="text-xs text-muted" style={{ marginTop: '12px' }}>* Tài khoản này dùng để khách thuê đăng nhập xem thông tin phòng.</p>
                            </div>
                            <div className="modal-footer"><button className="action-btn" onClick={closeModal}>Đóng</button><button className="action-btn primary" onClick={handleSaveAccount}>Cấp tài khoản</button></div>
                        </>
                    )}
                </div>
            </div>
        );
    };

    const renderContent = () => {
        const totalRoomsCount = rooms.length;
        const occupiedCount = rooms.filter(r => r.status === 'Đang ở').length;
        const occRate = totalRoomsCount > 0 ? Math.round((occupiedCount / totalRoomsCount) * 100) : 0;

        switch (activeTab) {
            case 'rooms':
                return <RoomList
                    rooms={rooms}
                    openModal={openModal}
                    openAccountModal={openAccountModal}
                    handleStatusChange={handleStatusChange}
                    handleDeleteRoom={handleDeleteRoom}
                />;
            case 'tenants':
                return <TenantList
                    tenants={tenants}
                    openModal={openModal}
                    handleEditTenant={handleEditTenant}
                />;
            case 'utilities':
                return <UtilityManagement
                    utilities={utilities}
                    openModal={openModal}
                    setUtilities={setUtilities}
                />;
            case 'invoices':
                return <InvoiceManagement
                    invoices={invoices}
                    openModal={openModal}
                    handleInvoiceStatusChange={handleInvoiceStatusChange}
                    setInvoices={setInvoices}
                />;
            case 'issues':
                return <IssueTracker
                    issues={issues}
                    handleDragOver={handleDragOver}
                    handleDragLeave={handleDragLeave}
                    handleDrop={handleDrop}
                    handleDragStart={handleDragStart}
                    handleDragEnd={handleDragEnd}
                />;
            case 'overview':
                return <Overview
                    rooms={rooms}
                    occupiedCount={occupiedCount}
                    occRate={occRate}
                />;
            case 'settings':
                return <GeneralSettings
                    settingsInfo={settingsInfo}
                    setSettingsInfo={setSettingsInfo}
                    newAmenity={newAmenity}
                    setNewAmenity={setNewAmenity}
                    handleAddAmenity={handleAddAmenity}
                    handleRemoveAmenity={handleRemoveAmenity}
                    handleServiceChange={handleServiceChange}
                    handleRemoveService={handleRemoveService}
                    handleAddService={handleAddService}
                />;
            default:
                return <Overview
                    rooms={rooms}
                    occupiedCount={occupiedCount}
                    occRate={occRate}
                />;
        }
    };

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div style={{ marginBottom: '32px' }}><h2 className="brand-logo">StayHub.</h2><div className="brand-subtitle">Quản lý trọ thông minh</div></div>
                <nav className="sidebar-nav">
                    <ul className="nav-list">
                        {menuItems.map((item) => <li key={item.id} className={`nav-item ${activeTab === item.id ? 'active' : ''}`} onClick={() => setActiveTab(item.id)}><span className="nav-icon">{item.icon}</span><span className="nav-label">{item.label}</span></li>)}
                    </ul>
                </nav>
                <div className="sidebar-footer">
                    <div className="user-profile-sm"><div className="avatar-sm">N</div><div className="user-info-sm"><h4>Giang Nguyen</h4><span>Admin</span></div></div>
                    <button className="logout-icon-btn" title="Đăng xuất" onClick={onLogout}><LogOut size={18} /></button>
                </div>
            </aside>
            <main className="main-content">{renderContent()}</main>
            {renderModal()}
        </div>
    );
};

export default Dashboard;
