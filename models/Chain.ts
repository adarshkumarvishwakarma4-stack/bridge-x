import mongoose, { Schema, Document } from 'mongoose';

export interface IChain extends Document {
  name: string;
  symbol: string;
  chainId: number;
  logo: string;
}

const ChainSchema = new Schema<IChain>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    symbol: {
      type: String,
      required: true,
      unique: true,
    },
    chainId: {
      type: Number,
      required: true,
      unique: true,
    },
    logo: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: false,
  }
);

export default mongoose.models.Chain || mongoose.model<IChain>('Chain', ChainSchema);
