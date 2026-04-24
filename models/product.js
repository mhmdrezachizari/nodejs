import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'نام محصول الزامی است'],
    trim: true,
    maxlength: [100, 'نام محصول نباید بیشتر از ۱۰۰ کاراکتر باشد']
  },
  price: {
    type: Number,
    required: [true, 'قیمت الزامی است'],
    default: 0
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Electronics', 'Fashion', 'Home', 'Books'] // محدود کردن دسته‌بندی
  },
  inStock: {
    type: Boolean,
    default: true
  }
}, { 
  timestamps: true // فیلدهای createdAt و updatedAt را خودکار می‌سازد
});

// نکته حیاتی: در Next.js باید چک کنیم مدل قبلاً کامپایل شده یا نه
export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
