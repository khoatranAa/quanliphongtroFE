import React from 'react';

const IssueTracker = ({ issues, handleDragOver, handleDragLeave, handleDrop, handleDragStart, handleDragEnd }) => {
    const statuses = [
        { id: 'new', label: 'Mới tạo', icon: '⚠️', color: '#eab308' },
        { id: 'processing', label: 'Đang xử lý', icon: '🕒', color: '#3b82f6' },
        { id: 'done', label: 'Đã hoàn tất', icon: '✔', color: '#10b981' }
    ];

    return (
        <>
            <div className="topbar-modern"><div className="flex-col"><h1 className="page-title">Yêu cầu & Sự cố</h1><span className="text-muted text-sm" style={{ marginTop: '4px' }}>Quản lý các phản ánh bảo trì từ khách thuê (Kéo thả thẻ qua lại)</span></div></div>
            <div className="kanban-board">
                {statuses.map(col => {
                    const colIssues = issues.filter(i => i.status === col.id);
                    return (
                        <div className="kanban-col" key={col.id} onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={(e) => handleDrop(e, col.id)}>
                            <div className="kanban-header"><h3><span style={{ color: col.color }}>{col.icon}</span> {col.label}</h3><span className="kanban-count">{colIssues.length}</span></div>
                            {colIssues.length === 0 && <div className="kanban-card empty">Kéo thả sự cố vào đây</div>}
                            {colIssues.map(iss => (
                                <div className="kanban-card" key={iss.id} draggable onDragStart={(e) => handleDragStart(e, iss.id)} onDragEnd={handleDragEnd}>
                                    <div className="k-card-top"><span className={`priority-tag priority-${iss.priority}`}>{iss.priority === 'urgent' ? 'Khẩn cấp' : (iss.priority === 'medium' ? 'Trung bình' : 'Thấp')}</span><span className="k-card-date">{iss.time}</span></div>
                                    <h4 className="k-card-title">{iss.title}</h4><p className="k-card-desc">{iss.desc}</p>
                                    <div className="k-card-footer"><span className="font-semibold">{iss.room}</span><span className="k-card-tenant">{iss.tenant}</span></div>
                                </div>
                            ))}
                        </div>
                    );
                })}
            </div>
        </>
    );
};

export default IssueTracker;
