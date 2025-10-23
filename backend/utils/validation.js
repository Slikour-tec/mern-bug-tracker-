exports.validateBug = (data) => {
  if (!data || !data.title) return 'Title is required';
  if (data.status && !['open','in-progress','resolved'].includes(data.status)) return 'Invalid status';
  return null;
};
