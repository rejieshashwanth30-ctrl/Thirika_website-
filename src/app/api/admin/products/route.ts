import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getProducts, saveProduct, deleteProduct } from '@/lib/db';

export async function GET() {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const products = await getProducts({ publishedOnly: false });
  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await req.json();

    if (!data.name || typeof data.price !== 'number' || !data.category) {
      return NextResponse.json(
        { error: 'Product name, valid price, and category are required' },
        { status: 400 }
      );
    }

    const saved = await saveProduct(data);

    // Revalidate affected storefront pages and admin
    try {
      revalidatePath('/', 'layout');
      revalidatePath('/shop');
      revalidatePath(`/shop/${saved.category}`);
      revalidatePath('/admin');
    } catch (revalErr) {
      console.warn('Revalidation warning:', revalErr);
    }

    return NextResponse.json({ success: true, product: saved });
  } catch (error: any) {
    console.error('Error saving product:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save product to database' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const isAuthorized = await verifyAdminSession();
  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
    }

    await deleteProduct(id);

    try {
      revalidatePath('/', 'layout');
      revalidatePath('/shop');
      revalidatePath('/admin');
    } catch (revalErr) {
      console.warn('Revalidation warning:', revalErr);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to delete product from database' },
      { status: 500 }
    );
  }
}
