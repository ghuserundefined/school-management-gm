import { studentsRepository } from './students.repository';
import { ApiError } from '../../utils/ApiError';

export const studentsService = {
  create: async (data: any) => {
    // Parse Date fields if necessary
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    
    // Map feeDetails
    if (data.feeDetails) {
      data.miscellaneousFee = data.feeDetails.miscellaneousFee;
      data.monthlyFee = data.feeDetails.monthlyFee;
      data.courseFee = data.feeDetails.courseFee;
      delete data.feeDetails;
    }
    
    // Map className to string
    if (data.className !== undefined) {
      data.className = String(data.className);
    }
    
    return await studentsRepository.create(data);
  },
  getAll: async (query: any) => {
    const { search, status, page, limit, sortBy, sortOrder } = query;
    return await studentsRepository.findAll(
      { search, status },
      { page, limit, sortBy, sortOrder }
    );
  },
  getById: async (id: string) => {
    const record = await studentsRepository.findById(id);
    if (!record) throw new ApiError(404, 'Student not found');
    return record;
  },
  update: async (id: string, data: any) => {
    await studentsService.getById(id);
    if (data.dateOfBirth) data.dateOfBirth = new Date(data.dateOfBirth);
    
    if (data.feeDetails) {
      data.miscellaneousFee = data.feeDetails.miscellaneousFee;
      data.monthlyFee = data.feeDetails.monthlyFee;
      data.courseFee = data.feeDetails.courseFee;
      delete data.feeDetails;
    }
    
    if (data.className !== undefined) {
      data.className = String(data.className);
    }

    return await studentsRepository.update(id, data);
  },
  delete: async (id: string) => {
    await studentsService.getById(id);
    return await studentsRepository.delete(id);
  }
};
