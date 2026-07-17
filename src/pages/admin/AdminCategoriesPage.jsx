import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash } from 'react-icons/hi';
import { categoryApi } from '../../api/categoryApi';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Modal from '../../components/ui/Modal';
import Spinner from '../../components/ui/Spinner';
import { useDisclosure } from '../../hooks/useDisclosure';

const AdminCategoriesPage = () => {
  const queryClient = useQueryClient();
  const modal = useDisclosure();
  const [editingCategory, setEditingCategory] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: () => categoryApi.getAll({ includeInactive: 'true' }),
  });

  const saveMutation = useMutation({
    mutationFn: () => (editingCategory ? categoryApi.update(editingCategory._id, form) : categoryApi.create(form)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      toast.success(editingCategory ? 'Category updated' : 'Category created');
      modal.close();
      setForm({ name: '', description: '' });
      setEditingCategory(null);
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to save category'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => categoryApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      toast.success('Category deleted');
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to delete category'),
  });

  const openCreate = () => {
    setEditingCategory(null);
    setForm({ name: '', description: '' });
    modal.open();
  };

  const openEdit = (cat) => {
    setEditingCategory(cat);
    setForm({ name: cat.name, description: cat.description });
    modal.open();
  };

  const categories = data?.data?.categories || [];

  if (isLoading) return <Spinner fullPage />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black">Manage Categories</h1>
        <Button onClick={openCreate}>
          <HiOutlinePlus className="h-4 w-4" /> New Category
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat._id} className="card-surface p-5">
            <div className="flex items-start justify-between">
              <h3 className="font-bold">{cat.name}</h3>
              <div className="flex gap-1">
                <button onClick={() => openEdit(cat)} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
                  <HiOutlinePencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete category "${cat.name}"?`)) deleteMutation.mutate(cat._id);
                  }}
                  className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded text-danger"
                >
                  <HiOutlineTrash className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="mt-2 text-sm text-ink-muted line-clamp-2">{cat.description}</p>
            <p className="mt-3 text-xs text-gray-400">{cat.courseCount || 0} courses</p>
          </div>
        ))}
      </div>

      <Modal isOpen={modal.isOpen} onClose={modal.close} title={editingCategory ? 'Edit Category' : 'New Category'}>
        <div className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <Textarea
            label="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Button fullWidth onClick={() => saveMutation.mutate()} isLoading={saveMutation.isPending} disabled={!form.name.trim()}>
            {editingCategory ? 'Save Changes' : 'Create Category'}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminCategoriesPage;
