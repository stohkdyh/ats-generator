export const normalizeUrl = (url) => {
  if (!url || typeof url !== 'string') {
    return '';
  }

  const trimmed = url.trim();
  if (!trimmed) {
    return '';
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
};

export const formatMonthYear = (value) => {
  if (!value) {
    return '';
  }

  const [year, month] = value.split('-');
  if (!year || !month) {
    return value;
  }

  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  const monthIndex = Number(month) - 1;
  if (Number.isNaN(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return value;
  }

  return `${monthNames[monthIndex]} ${year}`;
};

export const formatDateRange = (startDate, endDate, isCurrent) => {
  const start = formatMonthYear(startDate) || 'N/A';
  const end = isCurrent ? 'Present' : formatMonthYear(endDate) || 'N/A';

  return `${start} - ${end}`;
};

export const isNonEmptyText = (value) => Boolean(value && value.trim());
