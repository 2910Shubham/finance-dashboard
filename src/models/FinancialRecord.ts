import mongoose, { Document } from 'mongoose'

export interface IFinancialRecord extends Document {
  amount: number
  type: 'income' | 'expense'
  category: string
  date: Date
  notes: string
  createdBy: mongoose.Types.ObjectId
  deletedAt: Date | null
  createdAt: Date
  updatedAt: Date
}

const financialRecordSchema = new mongoose.Schema<IFinancialRecord>(
  {
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    type: {
      type: String,
      enum: ['income', 'expense'],
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    date: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

financialRecordSchema.index({ type: 1, date: -1 })
financialRecordSchema.index({ category: 1 })
financialRecordSchema.index({ createdBy: 1 })
financialRecordSchema.index({ deletedAt: 1 })

const FinancialRecord =
  mongoose.models.FinancialRecord || mongoose.model<IFinancialRecord>('FinancialRecord', financialRecordSchema)

export default FinancialRecord
