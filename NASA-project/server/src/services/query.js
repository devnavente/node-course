const DEFAULT_LIMIT_NUM = 0;
const DEFAULT_PAGE_NUM = 1;

function getPagination(query) {
  const limit = Math.abs(query.limit) || DEFAULT_LIMIT_NUM;
  const page = Math.abs(query.page) || DEFAULT_PAGE_NUM;
  const skip = limit ? (page - 1) * limit : page - 1;

  return {
    skip,
    limit,
  };
}

module.exports = {
  getPagination,
};
