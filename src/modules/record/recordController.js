const recordService = require("./recordService");

const createRecord = async (req, res) => {
try{
 const record = await recordService.createRecord(req.body, req.user.id);
 res.status(201).json(record);
}catch(error) {
   res.status(400).json({message: error.message});
}
};

const getRecords = async (req, res) => {
try{
const records = await recordService.getRecords(req.query, req.user);
res.json(records);
}catch(error){
    res.status(400).json({message: error.message});
}
};
const getRecordById = async (id) => {
  const record = records.find((r) => r.id === parseInt(id));
  if (!record) throw new Error("Record not found");
  return record;
};

const updateRecord = async (id, data) => {
  const record = records.find((r) => r.id === parseInt(id));
  if (!record) throw new Error("Record not found");

  Object.assign(record, data);
  return record;
};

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
}