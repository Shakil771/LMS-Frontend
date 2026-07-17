import { useQuery } from '@tanstack/react-query';
import { certificateApi } from '../../api/certificateApi';
import Pagination from '../../components/ui/Pagination';
import Spinner from '../../components/ui/Spinner';
import { usePagination } from '../../hooks/usePagination';
import { formatDate } from '../../utils/formatters';

const AdminCertificatesPage = () => {
  const { page, setPage } = usePagination(15);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-certificates', page],
    queryFn: () => certificateApi.getAllAdmin({ page, limit: 15 }),
  });

  const certificates = data?.data?.certificates || [];
  const meta = data?.meta || { totalPages: 1 };

  if (isLoading) return <Spinner fullPage />;

  return (
    <div>
      <h1 className="text-2xl font-black mb-6">Issued Certificates</h1>

      <div className="card-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-surface-dark text-left">
            <tr>
              <th className="px-4 py-3 font-bold">Certificate ID</th>
              <th className="px-4 py-3 font-bold">Student</th>
              <th className="px-4 py-3 font-bold">Course</th>
              <th className="px-4 py-3 font-bold">Issued</th>
              <th className="px-4 py-3 font-bold text-right">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {certificates.map((c) => (
              <tr key={c._id}>
                <td className="px-4 py-3 font-mono text-xs">{c.certificateId}</td>
                <td className="px-4 py-3">{c.student?.name}</td>
                <td className="px-4 py-3 max-w-xs truncate">{c.course?.title}</td>
                <td className="px-4 py-3 text-gray-400">{formatDate(c.issuedAt)}</td>
                <td className="px-4 py-3 text-right">
                  <a href={c.pdfUrl} target="_blank" rel="noreferrer" className="text-primary font-semibold hover:underline">
                    View PDF
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={page} totalPages={meta.totalPages} onPageChange={setPage} />
    </div>
  );
};

export default AdminCertificatesPage;
