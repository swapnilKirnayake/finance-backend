let records = []; //array of records 

//Service to create a record
const createRecord = async(data, userId) => {
const { amount, type, category, date } = data;

// check for amount or type is not given
if(!amount || !type) {
    throw new Error("Missing required fields");
}

const record = { 
    id: records.length + 1,
    amount,
    type,
    category,
    date,
    userId,
};
   records.push(record);

   return record;
};

// service to get all records
const getRecords = async (query, user) => {
  let result = records;

  // RBAC
  if (user.role !== "ADMIN") {
    result = result.filter((r) => r.userId === user.id);
  }

  // filter by type
  if (query.type) {
    result = result.filter((r) => r.type === query.type);
  }

  // filter by category
  if (query.category) {
    result = result.filter((r) => r.category === query.category);
  }

  return result;
};

// service to get record by id
const getRecordById = async (id) => {
  const record = records.find((r) => r.id === parseInt(id));
  if (!record) throw new Error("Record not found");
  return record;
};

// service to update record
const updateRecord = async (id, data) => {
  const record = records.find((r) => r.id === parseInt(id));
  if (!record) throw new Error("Record not found");

  Object.assign(record, data);
  return record;
};

//service to delete a record
const deleteRecord = async (id) => {
  const index = records.findIndex((r) => r.id === parseInt(id));
  if (index === -1) throw new Error("Record not found");

  records.splice(index, 1);
  return;
};

module.exports = {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord,
  records,
};