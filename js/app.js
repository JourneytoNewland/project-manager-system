// ===== 数据模型 =====
let appData = {
    projects: [
        {
            id: 'p1',
            name: '电商平台重构',
            category: '研发',
            color: '#6366F1',
            tasks: [
                {
                    id: 't1',
                    projectId: 'p1',
                    name: '需求分析',
                    status: 'done',
                    startDate: '2025-01-15',
                    endDate: '2025-01-18',
                    assignee: '张三',
                    priority: 'high',
                    progress: 100
                },
                {
                    id: 't2',
                    projectId: 'p1',
                    name: 'UI 设计',
                    status: 'in-progress',
                    startDate: '2025-01-19',
                    endDate: '2025-01-25',
                    assignee: '李四',
                    priority: 'high',
                    progress: 40
                },
                {
                    id: 't3',
                    projectId: 'p1',
                    name: '前端开发',
                    status: 'todo',
                    startDate: '2025-01-26',
                    endDate: '2025-02-05',
                    assignee: '王五',
                    priority: 'high',
                    progress: 0
                }
            ]
        },
        {
            id: 'p2',
            name: '移动端适配',
            category: '研发',
            color: '#8B5CF6',
            tasks: [
                {
                    id: 't4',
                    projectId: 'p2',
                    name: '响应式布局设计',
                    status: 'in-progress',
                    startDate: '2025-01-20',
                    endDate: '2025-01-28',
                    assignee: '赵六',
                    priority: 'medium',
                    progress: 60
                }
            ]
        }
    ],
    teamMembers: ['张三', '李四', '王五', '赵六'],
    categories: ['研发', '设计', '测试', '运维', '市场'],
    filters: {
        category: 'all',
        status: 'all',
        assignee: 'all'
    },
    selectedProjectId: null,
    ganttView: 'week'
};

let importedData = null;

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    loadFromLocalStorage();
    renderProjects();
    renderTasks();
    renderGanttChart();
    updateMetrics();
});

// ===== LocalStorage 持久化 =====
function saveToLocalStorage() {
    localStorage.setItem('projectManagerData', JSON.stringify(appData));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('projectManagerData');
    if (saved) {
        appData = JSON.parse(saved);
    }
}

// ===== 渲染项目列表 =====
function renderProjects() {
    const container = document.getElementById('projectList');
    const filteredProjects = filterProjectsList();

    container.innerHTML = filteredProjects.map(project => `
        <div class="glass-card project-card ${appData.selectedProjectId === project.id ? 'active' : ''}"
             onclick="selectProject('${project.id}')">
            <div class="flex items-center gap-3 mb-3">
                <div class="w-3 h-3 rounded-full" style="background: ${project.color}; box-shadow: 0 0 8px ${project.color}80"></div>
                <h3 class="font-semibold text-base">${project.name}</h3>
            </div>
            <div class="flex items-center justify-between text-sm text-[var(--text-muted)]">
                <span class="flex items-center gap-1">
                    <i data-lucide="check-square" class="w-3.5 h-3.5"></i>
                    ${project.tasks.length} 个任务
                </span>
                <span class="px-2 py-0.5 rounded-full" style="background: ${project.color}20; color: ${project.color}">${project.category}</span>
            </div>
        </div>
    `).join('');
}

function filterProjectsList() {
    let filtered = appData.projects;
    const filter = appData.filters.status;

    if (filter === 'active') {
        filtered = filtered.filter(p => p.tasks.some(t => t.status !== 'done'));
    } else if (filter === 'completed') {
        filtered = filtered.filter(p => p.tasks.every(t => t.status === 'done'));
    }

    return filtered;
}

function selectProject(projectId) {
    appData.selectedProjectId = projectId;
    renderProjects();
    renderTasks();
    renderGanttChart();
    updateMetrics();
}

function filterProjects(filter) {
    appData.filters.status = filter;
    renderProjects();
}

// ===== 渲染任务列表 =====
function renderTasks() {
    const container = document.getElementById('taskList');
    const project = appData.projects.find(p => p.id === appData.selectedProjectId);

    if (!project) {
        container.innerHTML = '<p class="text-[var(--text-muted)] text-center">请选择一个项目</p>';
        return;
    }

    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredTasks = project.tasks.filter(t =>
        t.name.toLowerCase().includes(searchTerm)
    );

    container.innerHTML = filteredTasks.map(task => `
        <div class="glass-card task-card">
            <div class="flex items-start justify-between mb-4">
                <h4 class="font-semibold text-lg flex-1 pr-4">${task.name}</h4>
                <div class="flex gap-2">
                    <button class="btn-icon text-sm hover:bg-white/50" onclick="editTask('${task.id}')">
                        <i data-lucide="edit-2" class="w-4 h-4"></i>
                    </button>
                    <button class="btn-icon text-sm text-[var(--error)] hover:bg-red-50" onclick="deleteTask('${task.id}')">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
            <div class="flex items-center gap-2 mb-4">
                <span class="status-badge status-${task.status}">
                    ${getStatusText(task.status)}
                </span>
                <span class="priority-${task.priority} text-xs font-medium">
                    ${getPriorityIcon(task.priority)}
                </span>
            </div>
            <div class="flex items-center gap-4 text-sm text-[var(--text-muted)] mb-4 py-2 px-3 rounded-lg bg-gray-50/50">
                <span class="flex items-center gap-2">
                    <i data-lucide="calendar" class="w-4 h-4"></i>
                    ${formatDate(task.startDate)} - ${formatDate(task.endDate)}
                </span>
            </div>
            <div class="flex items-center gap-4">
                <div class="avatar w-10 h-10">${task.assignee.substring(0, 2)}</div>
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm font-medium text-[var(--text-secondary)]">${task.assignee}</span>
                        <span class="text-sm font-bold gradient-text">${task.progress}%</span>
                    </div>
                    <div class="progress-bar h-2">
                        <div class="progress-fill" style="width: ${task.progress}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

// ===== 甘特图渲染 - 增强版 =====
function renderGanttChart() {
    const canvas = document.getElementById('ganttChart');
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;

    // 设置高分辨率
    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, rect.height);

    const project = appData.projects.find(p => p.id === appData.selectedProjectId);
    if (!project || project.tasks.length === 0) {
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '500 16px Space Grotesk';
        ctx.textAlign = 'center';
        ctx.fillText('请选择项目查看甘特图', rect.width / 2, rect.height / 2);
        return;
    }

    const tasks = project.tasks;
    const headerHeight = 60;
    const taskRowHeight = 60;
    const taskNameWidth = 180;
    const chartWidth = rect.width - taskNameWidth - 40;

    // 根据视图模式计算日期范围
    let minDate, maxDate, daysToShow;
    const dates = tasks.flatMap(t => [new Date(t.startDate), new Date(t.endDate)]);
    const taskMinDate = new Date(Math.min(...dates));
    const taskMaxDate = new Date(Math.max(...dates));

    switch(appData.ganttView) {
        case 'day':
            minDate = new Date(taskMinDate);
            maxDate = new Date(taskMinDate);
            maxDate.setDate(maxDate.getDate() + 1);
            daysToShow = 1;
            break;
        case 'week':
            minDate = new Date(taskMinDate);
            maxDate = new Date(taskMinDate);
            maxDate.setDate(maxDate.getDate() + 7);
            daysToShow = 7;
            break;
        case 'month':
        default:
            minDate = new Date(taskMinDate);
            minDate.setDate(minDate.getDate() - 3);
            maxDate = new Date(taskMaxDate);
            maxDate.setDate(maxDate.getDate() + 3);
            daysToShow = Math.max(14, getDaysDiff(minDate, maxDate) + 1);
            break;
    }

    const dayWidth = chartWidth / daysToShow;

    // 绘制背景渐变
    const bgGradient = ctx.createLinearGradient(0, 0, 0, rect.height);
    bgGradient.addColorStop(0, 'rgba(99, 102, 241, 0.02)');
    bgGradient.addColorStop(1, 'rgba(139, 92, 246, 0.02)');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    // 绘制网格和日期
    ctx.font = '500 13px Space Grotesk';
    for (let i = 0; i <= daysToShow; i++) {
        const date = new Date(minDate);
        date.setDate(date.getDate() + i);
        const x = taskNameWidth + 20 + i * dayWidth;

        // 绘制竖线
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, headerHeight);
        ctx.lineTo(x, rect.height);
        ctx.stroke();

        // 绘制日期
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        ctx.fillStyle = isWeekend ? '#EF4444' : '#6B7280';
        ctx.textAlign = 'center';

        if (appData.ganttView === 'day') {
            ctx.fillText(`${date.getMonth() + 1}月${date.getDate()}日`, x + dayWidth / 2, 30);
            ctx.font = '400 11px Space Grotesk';
            ctx.fillText(['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()], x + dayWidth / 2, 48);
            ctx.font = '500 13px Space Grotesk';
        } else if (appData.ganttView === 'week') {
            ctx.fillText(`${date.getMonth() + 1}/${date.getDate()}`, x + dayWidth / 2, 35);
        } else {
            if (i % 2 === 0) {
                ctx.fillText(`${date.getMonth() + 1}/${date.getDate()}`, x + dayWidth / 2, 35);
            }
        }
    }

    // 绘制今日线
    const today = new Date();
    if (today >= minDate && today <= maxDate) {
        const todayX = taskNameWidth + 20 + getDaysDiff(minDate, today) * dayWidth + dayWidth / 2;
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(todayX, headerHeight);
        ctx.lineTo(todayX, rect.height);
        ctx.stroke();
        ctx.setLineDash([]);

        // 今日标记
        ctx.fillStyle = '#EF4444';
        ctx.font = '600 11px Space Grotesk';
        ctx.textAlign = 'center';
        ctx.fillText('今日', todayX, headerHeight - 10);
    }

    // 绘制任务行
    tasks.forEach((task, index) => {
        const y = headerHeight + index * taskRowHeight + 15;
        const startDate = new Date(task.startDate);
        const endDate = new Date(task.endDate);
        const x = taskNameWidth + 20 + getDaysDiff(minDate, startDate) * dayWidth;
        const width = Math.max(dayWidth * 0.8, getDaysDiff(startDate, endDate) * dayWidth + dayWidth * 0.8);

        // 绘制任务名称(左侧)
        ctx.fillStyle = '#1F2937';
        ctx.font = '600 14px Space Grotesk';
        ctx.textAlign = 'left';
        ctx.fillText(task.name, 20, y + 20);

        // 绘制状态标签
        const statusColors = {
            'todo': '#F59E0B',
            'in-progress': '#3B82F6',
            'done': '#10B981'
        };
        const statusText = {
            'todo': '待办',
            'in-progress': '进行中',
            'done': '完成'
        };

        ctx.fillStyle = statusColors[task.status] + '20';
        roundRect(ctx, 20, y + 30, 50, 18, 4);
        ctx.fillStyle = statusColors[task.status];
        ctx.font = '500 11px Space Grotesk';
        ctx.fillText(statusText[task.status], 25, y + 43);

        // 绘制任务条阴影
        ctx.shadowColor = project.color + '40';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;

        // 绘制任务条背景
        ctx.fillStyle = 'rgba(0, 0, 0, 0.03)';
        roundRect(ctx, x, y + 8, width, 34, 8);

        // 绘制任务条进度
        const progressGradient = ctx.createLinearGradient(x, y, x + width, y);
        progressGradient.addColorStop(0, project.color);
        progressGradient.addColorStop(1, adjustColor(project.color, -30));
        ctx.fillStyle = progressGradient;
        roundRect(ctx, x, y + 8, width * (task.progress / 100), 34, 8);

        // 重置阴影
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // 绘制任务条边框
        ctx.strokeStyle = project.color;
        ctx.lineWidth = 2;
        roundRectStroke(ctx, x, y + 8, width, 34, 8);

        // 绘制进度文字
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '600 12px Space Grotesk';
        ctx.textAlign = 'center';
        if (width > 40) {
            ctx.fillText(`${task.progress}%`, x + width * (task.progress / 100) / 2, y + 29);
        }

        // 绘制日期范围
        ctx.fillStyle = '#6B7280';
        ctx.font = '400 11px Space Grotesk';
        ctx.textAlign = 'left';
        const dateStr = `${formatDate(task.startDate)} - ${formatDate(task.endDate)}`;
        ctx.fillText(dateStr, x + width + 10, y + 29);
    });
}

// Canvas 辅助函数
function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
}

function roundRectStroke(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.stroke();
}

function getDaysDiff(date1, date2) {
    return Math.floor((date2 - date1) / (1000 * 60 * 60 * 24));
}

function adjustColor(color, amount) {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}

function changeGanttView(view) {
    appData.ganttView = view;
    renderGanttChart();
}

// ===== 更新指标 - 联动项目 =====
function updateMetrics() {
    let projects, tasks;

    if (appData.selectedProjectId) {
        // 选中项目:显示该项目指标
        const project = appData.projects.find(p => p.id === appData.selectedProjectId);
        if (!project) return;
        projects = [project];
        tasks = project.tasks;
        document.getElementById('currentScope').textContent = project.name;
        document.getElementById('taskListTitle').textContent = `${project.name} - 任务列表`;
    } else {
        // 全部项目:显示全局指标
        projects = appData.projects;
        tasks = appData.projects.flatMap(p => p.tasks);
        document.getElementById('currentScope').textContent = '全部项目';
        document.getElementById('taskListTitle').textContent = '任务列表';
    }

    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const uniqueMembers = [...new Set(tasks.map(t => t.assignee))].length;

    // 更新指标数字
    document.getElementById('metricProjects').textContent = totalProjects;
    document.getElementById('metricTasks').textContent = totalTasks;
    document.getElementById('metricCompletion').textContent = completionRate + '%';
    document.getElementById('metricInProgress').textContent = inProgressTasks;
    document.getElementById('metricMembers').textContent = uniqueMembers;
}

// ===== 模态框操作 =====
function showAddProjectModal() {
    document.getElementById('addProjectModal').classList.add('active');
}

function showAddTaskModal() {
    if (!appData.selectedProjectId) {
        alert('请先选择一个项目');
        return;
    }
    document.getElementById('addTaskModal').classList.add('active');
}

function showImportModal() {
    document.getElementById('importModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// ===== 表单处理 =====
function handleProjectSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const project = {
        id: 'p' + Date.now(),
        name: form.projectName.value,
        category: form.category.value,
        color: form.color.value,
        tasks: []
    };

    appData.projects.push(project);
    saveToLocalStorage();
    renderProjects();
    updateMetrics();
    closeModal('addProjectModal');
    form.reset();
}

function handleTaskSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const project = appData.projects.find(p => p.id === appData.selectedProjectId);

    if (!project) return;

    const task = {
        id: 't' + Date.now(),
        projectId: project.id,
        name: form.taskName.value,
        startDate: form.startDate.value,
        endDate: form.endDate.value,
        assignee: form.assignee.value,
        priority: form.priority.value,
        status: form.status.value,
        progress: parseInt(form.progress.value)
    };

    project.tasks.push(task);
    saveToLocalStorage();
    renderProjects();
    renderTasks();
    renderGanttChart();
    updateMetrics();
    closeModal('addTaskModal');
    form.reset();
}

function deleteTask(taskId) {
    if (!confirm('确定要删除这个任务吗?')) return;

    const project = appData.projects.find(p => p.id === appData.selectedProjectId);
    if (!project) return;

    project.tasks = project.tasks.filter(t => t.id !== taskId);
    saveToLocalStorage();
    renderProjects();
    renderTasks();
    renderGanttChart();
    updateMetrics();
}

// ===== Excel 导入 =====
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(firstSheet);

            importedData = parseExcelData(jsonData);
            showImportPreview(importedData);
            document.getElementById('confirmImportBtn').disabled = false;
        } catch (error) {
            alert('Excel 解析失败: ' + error.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function parseExcelData(jsonData) {
    const projectsMap = new Map();

    jsonData.forEach(row => {
        const projectName = row['项目名称'];
        const taskName = row['任务名称'];
        const startDate = row['开始日期'];
        const endDate = row['结束日期'];
        const assignee = row['负责人'] || '未分配';
        const status = mapStatus(row['状态']);
        const priority = mapPriority(row['优先级']);
        const progress = parseInt(row['进度']) || 0;
        const category = row['分类'] || '研发';

        if (!projectName || !taskName || !startDate || !endDate) return;

        if (!projectsMap.has(projectName)) {
            projectsMap.set(projectName, {
                id: 'p' + Date.now() + Math.random(),
                name: projectName,
                category: category,
                color: getRandomColor(),
                tasks: []
            });
        }

        const project = projectsMap.get(projectName);
        project.tasks.push({
            id: 't' + Date.now() + Math.random(),
            projectId: project.id,
            name: taskName,
            startDate: formatDateForExcel(startDate),
            endDate: formatDateForExcel(endDate),
            assignee: assignee,
            status: status,
            priority: priority,
            progress: progress
        });
    });

    return Array.from(projectsMap.values());
}

function mapStatus(status) {
    const statusMap = {
        '待办': 'todo',
        '进行中': 'in-progress',
        '已完成': 'done'
    };
    return statusMap[status] || 'todo';
}

function mapPriority(priority) {
    const priorityMap = {
        '高': 'high',
        '中': 'medium',
        '低': 'low'
    };
    return priorityMap[priority] || 'medium';
}

function formatDateForExcel(date) {
    if (typeof date === 'number') {
        const d = new Date((date - 25569) * 86400 * 1000);
        return d.toISOString().split('T')[0];
    }
    return date;
}

function showImportPreview(data) {
    const preview = document.getElementById('importPreview');
    const content = document.getElementById('previewContent');
    preview.classList.remove('hidden');
    content.textContent = JSON.stringify(data.slice(0, 10), null, 2);
}

function confirmImport() {
    if (!importedData) return;

    appData.projects.push(...importedData);
    saveToLocalStorage();
    renderProjects();
    renderTasks();
    renderGanttChart();
    updateMetrics();
    closeModal('importModal');
    alert(`成功导入 ${importedData.length} 个项目!`);
    importedData = null;
}

function getRandomColor() {
    const colors = ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ===== 辅助函数 =====
function getStatusText(status) {
    const statusMap = {
        'todo': '待办',
        'in-progress': '进行中',
        'done': '已完成'
    };
    return statusMap[status] || status;
}

function getPriorityIcon(priority) {
    const iconMap = {
        'high': '🔴',
        'medium': '🟡',
        'low': '🟢'
    };
    return iconMap[priority] || '';
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
}

// ===== 搜索功能 =====
document.getElementById('searchInput').addEventListener('input', renderTasks);

// ===== 下载 Excel 模板 =====
function downloadTemplate() {
    const template = [
        {
            '项目名称': '示例项目',
            '任务名称': '示例任务',
            '开始日期': '2025-01-20',
            '结束日期': '2025-01-25',
            '负责人': '张三',
            '状态': '待办',
            '优先级': '高',
            '进度': 0,
            '分类': '研发'
        }
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '模板');
    XLSX.writeFile(wb, '项目管理系统模板.xlsx');
}

// ===== 下载测试数据 =====
function downloadTestData() {
    const testData = [
        {
            '项目名称': '电商平台重构',
            '任务名称': '需求分析',
            '开始日期': '2025-01-15',
            '结束日期': '2025-01-18',
            '负责人': '张三',
            '状态': '已完成',
            '优先级': '高',
            '进度': 100,
            '分类': '研发'
        },
        {
            '项目名称': '电商平台重构',
            '任务名称': 'UI 设计',
            '开始日期': '2025-01-19',
            '结束日期': '2025-01-25',
            '负责人': '李四',
            '状态': '进行中',
            '优先级': '高',
            '进度': 40,
            '分类': '研发'
        },
        {
            '项目名称': '电商平台重构',
            '任务名称': '前端开发',
            '开始日期': '2025-01-26',
            '结束日期': '2025-02-05',
            '负责人': '王五',
            '状态': '待办',
            '优先级': '高',
            '进度': 0,
            '分类': '研发'
        },
        {
            '项目名称': '电商平台重构',
            '任务名称': '后端开发',
            '开始日期': '2025-01-26',
            '结束日期': '2025-02-08',
            '负责人': '赵六',
            '状态': '待办',
            '优先级': '高',
            '进度': 0,
            '分类': '研发'
        },
        {
            '项目名称': '电商平台重构',
            '任务名称': '测试',
            '开始_date': '2025-02-06',
            '结束日期': '2025-02-10',
            '负责人': '张三',
            '状态': '待办',
            '优先级': '中',
            '进度': 0,
            '分类': '测试'
        },
        {
            '项目名称': '移动端适配',
            '任务名称': '响应式布局设计',
            '开始日期': '2025-01-20',
            '结束日期': '2025-01-28',
            '负责人': '李四',
            '状态': '进行中',
            '优先级': '中',
            '进度': 60,
            '分类': '研发'
        },
        {
            '项目名称': '移动端适配',
            '任务名称': '移动端测试',
            '开始日期': '2025-01-29',
            '结束日期': '2025-02-03',
            '负责人': '王五',
            '状态': '待办',
            '优先级': '低',
            '进度': 0,
            '分类': '测试'
        },
        {
            '项目名称': '数据库优化',
            '任务名称': '索引优化',
            '开始日期': '2025-01-22',
            '结束日期': '2025-01-26',
            '负责人': '赵六',
            '状态': '进行中',
            '优先级': '中',
            '进度': 30,
            '分类': '运维'
        },
        {
            '项目名称': '数据库优化',
            '任务名称': '性能监控',
            '开始日期': '2025-01-27',
            '结束日期': '2025-01-31',
            '负责人': '张三',
            '状态': '待办',
            '优先级': '低',
            '进度': 0,
            '分类': '运维'
        },
        {
            '项目名称': '市场推广',
            '任务名称': '社交媒体营销',
            '开始日期': '2025-01-18',
            '结束日期': '2025-02-15',
            '负责人': '李四',
            '状态': '进行中',
            '优先级': '中',
            '进度': 25,
            '分类': '市场'
        }
    ];

    const ws = XLSX.utils.json_to_sheet(testData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, '测试数据');
    XLSX.writeFile(wb, '项目管理系统测试数据.xlsx');
}

// ===== 窗口大小调整 =====
window.addEventListener('resize', renderGanttChart);
