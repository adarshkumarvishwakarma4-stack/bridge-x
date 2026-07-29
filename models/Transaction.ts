import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  walletAddress: string;
  txHash: string;
  sourceChain: string;
  destinationChain: string;
  token: string;
  amount: number;
  bridgeFee: number;
  gasFee: number;
  estimatedTime: number;
  status: 'Pending' | 'Processing' | 'Completed' | 'Failed';
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>(
  {
    walletAddress: {
      type: String,
      required: true,
      lowercase: true,
    },
    txHash: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    sourceChain: {
      type: String,
      required: true,
    },
    destinationChain: {
      type: String,
      required: true,
    },
    token: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    bridgeFee: {
      type: Number,
      required: true,
      min: 0,
    },
    gasFee: {
      type: Number,
      required: true,
      min: 0,
    },
    estimatedTime: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Completed', 'Failed'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Transaction ||
  mongoose.model<ITransaction>('Transaction', TransactionSchema);
