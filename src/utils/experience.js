const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const EXPERIENCE_TIMELINE = [
    {
        company: 'AIM',
        url: 'https://aim.media/',
        role: 'Creative Editor',
        type: 'Full-time',
        start: { year: 2026, month: 10 },
        end: null,
        location: 'Greater Bengaluru Area · On-site',
        skills: ['Adobe Photoshop', 'Adobe Illustrator', 'Video Editing', 'Motion Design'],
        current: true,
    },
    {
        company: 'VDart',
        url: 'https://www.vdart.com/',
        role: 'Video Editor & Motion Designer',
        type: 'Full-time',
        start: { year: 2026, month: 4 },
        end: { year: 2026, month: 9 },
        location: 'Trichy · On-site',
        skills: ['After Effects', 'Premiere Pro', 'Motion Design'],
        current: false,
    },
    {
        company: 'Rategle Technologies',
        url: 'https://www.rategle.co.in/',
        role: 'Video Editor',
        type: 'Full-time',
        start: { year: 2024, month: 7 },
        end: { year: 2026, month: 3 },
        location: 'Trichy · On-site',
        skills: ['Video Editing', 'Color Grading', 'Sound Design'],
        current: false,
    },
];

const toMonthIndex = ({ year, month }) => year * 12 + (month - 1);

const formatMonthYear = ({ year, month }) => `${MONTH_NAMES[month - 1]} ${year}`;

export const formatDuration = (totalMonths) => {
    const safeMonths = Math.max(1, totalMonths);
    const yrs = Math.floor(safeMonths / 12);
    const mos = safeMonths % 12;
    const parts = [];
    if (yrs > 0) parts.push(`${yrs} ${yrs === 1 ? 'yr' : 'yrs'}`);
    if (mos > 0) parts.push(`${mos} ${mos === 1 ? 'mo' : 'mos'}`);
    return parts.join(' ');
};

export const getRoleMonths = (entry, now = new Date()) => {
    const startIdx = toMonthIndex(entry.start);
    const endIdx = entry.end
        ? toMonthIndex(entry.end)
        : now.getFullYear() * 12 + now.getMonth();
    return Math.max(1, endIdx - startIdx + 1);
};

export const formatRolePeriod = (entry, now = new Date()) => {
    const startLabel = formatMonthYear(entry.start);
    const endLabel = entry.end ? formatMonthYear(entry.end) : 'Present';
    const months = getRoleMonths(entry, now);
    return `${startLabel} – ${endLabel} · ${formatDuration(months)}`;
};

export const getExperienceEntries = (now = new Date()) =>
    EXPERIENCE_TIMELINE.map((entry) => ({
        ...entry,
        period: formatRolePeriod(entry, now),
    }));

export const calculateTotalExperience = (now = new Date()) => {
    const activeMonths = new Set();
    const currentIdx = now.getFullYear() * 12 + now.getMonth();

    for (const entry of EXPERIENCE_TIMELINE) {
        const startIdx = toMonthIndex(entry.start);
        const endIdx = entry.end ? toMonthIndex(entry.end) : currentIdx;
        for (let idx = startIdx; idx <= endIdx; idx += 1) {
            activeMonths.add(idx);
        }
    }

    const totalMonths = activeMonths.size;
    const years = Math.floor(totalMonths / 12);
    const remainingMonths = totalMonths % 12;

    let label;
    if (years === 0) {
        label = `${totalMonths} ${totalMonths === 1 ? 'month' : 'months'}`;
    } else if (remainingMonths === 0) {
        label = `${years} ${years === 1 ? 'year' : 'years'}`;
    } else {
        label = `${years} ${years === 1 ? 'year' : 'years'} ${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`;
    }

    return { totalMonths, years, remainingMonths, label };
};
