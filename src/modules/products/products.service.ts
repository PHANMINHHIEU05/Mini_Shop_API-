import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Tai nghe Bluetooth',
      description: 'Tai nghe không dây pin 30 giờ, chống ồn cơ bản.',
      price: 890000,
      stock: 15,
      category: 'audio',
      isPublished: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'Chuột gaming RGB',
      description: 'Chuột gaming 7 nút, cảm biến chính xác cao.',
      price: 450000,
      stock: 25,
      category: 'accessories',
      isPublished: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'Bàn phím cơ hot swap',
      description: 'Bàn phím cơ layout 75%, switch tactile.',
      price: 1250000,
      stock: 8,
      category: 'accessories',
      isPublished: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  getPublicProducts() {
    return this.products.filter((product) => product.isPublished);
  }

  getAllProducts() {
    return [...this.products];
  }

  getAdminSummary() {
    const publishedProducts = this.products.filter((product) => product.isPublished);
    const totalStock = this.products.reduce((sum, product) => sum + product.stock, 0);

    return {
      totalProducts: this.products.length,
      publishedProducts: publishedProducts.length,
      hiddenProducts: this.products.length - publishedProducts.length,
      totalStock,
    };
  }

  findPublicById(id: number): Product {
    const product = this.products.find(
      (item) => item.id === id && item.isPublished,
    );

    if (!product) {
      throw new NotFoundException('Không tìm thấy sản phẩm đang được hiển thị.');
    }

    return product;
  }

  findById(id: number): Product {
    const product = this.products.find((item) => item.id === id);

    if (!product) {
      throw new NotFoundException('Không tìm thấy sản phẩm.');
    }

    return product;
  }

  create(payload: CreateProductDto): Product {
    const now = new Date().toISOString();
    const nextId =
      this.products.length > 0
        ? Math.max(...this.products.map((product) => product.id)) + 1
        : 1;

    const newProduct: Product = {
      id: nextId,
      name: payload.name,
      description: payload.description,
      price: payload.price,
      stock: payload.stock,
      category: payload.category,
      isPublished: payload.isPublished ?? true,
      createdAt: now,
      updatedAt: now,
    };

    this.products.push(newProduct);

    return newProduct;
  }

  update(id: number, payload: UpdateProductDto): Product {
    const product = this.findById(id);

    Object.assign(product, {
      ...payload,
      updatedAt: new Date().toISOString(),
    });

    return product;
  }

  remove(id: number) {
    const product = this.findById(id);
    this.products = this.products.filter((item) => item.id !== id);

    return {
      message: 'Đã xóa sản phẩm thành công.',
      deletedProduct: product,
    };
  }
}
