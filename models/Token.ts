import mongoose, { Schema, Document } from 'mongoose';

export interface IToken extends Document {
  symbol: string;
  name: string;
  decimals: number;
  supportedChains: string[];
}

const TokenSchema = new Schema<IToken>(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    decimals: {
      type: Number,
      required: true,
      default: 18,
    },
    supportedChains: {
      type: [String],
      required: true,
      default: [],
    },
  },
  {
    timestamps: false,
  }
);

export default mongoose.models.Token || mongoose.model<IToken>('Token', TokenSchema);
