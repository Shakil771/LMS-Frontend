import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { HiOutlineBadgeCheck, HiOutlineDownload } from 'react-icons/hi';
// import { certificateApi } from '../api/certificateApi';
// import Spinner from '../components/ui/Spinner';
// import Button from '../components/ui/Button';
// import { formatDate } from '../utils/formatters';
// import { ROUTES } from '../constants/routes';

const CertificatePage = () => {
  const { courseId } = useParams();

  const generateMutation = useMutation({
    mutationFn: () => certificateApi.generate(courseId),
  });

  const { data, isLoading } = useQuery({
    queryKey: ['my-certificates'],
    queryFn: () => certificateApi.getMyCertificates(),
  });

  const existingCertificate = (data?.data?.certificates || []).find((c) => c.course?._id === courseId);
  const certificate = generateMutation.data?.data?.certificate || existingCertificate;

  if (isLoading) return <Spinner fullPage />;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <HiOutlineBadgeCheck className="h-20 w-20 text-primary mx-auto" />
      <h1 className="mt-4 text-2xl font-black">Course Certificate</h1>

      {certificate ? (
        <div className="mt-8 card-surface p-8">
          <p className="text-sm text-ink-muted">Certificate ID</p>
          <p className="font-mono font-bold">{certificate.certificateId}</p>
          <p className="mt-4 text-lg font-bold">{certificate.courseTitle}</p>
          <p className="mt-1 text-sm text-ink-muted">Issued to {certificate.studentName}</p>
          <p className="mt-1 text-xs text-ink-muted">Issued on {formatDate(certificate.issuedAt)}</p>
          <a href={certificate.pdfUrl} target="_blank" rel="noreferrer">
            <Button className="mt-6">
              <HiOutlineDownload className="h-4 w-4" />
              Download Certificate
            </Button>
          </a>
        </div>
      ) : (
        <div className="mt-8">
          <p className="text-ink-muted">Complete the course to generate your certificate.</p>
          <Button className="mt-6" onClick={() => generateMutation.mutate()} isLoading={generateMutation.isPending}>
            Generate Certificate
          </Button>
        </div>
      )}

      <div className="mt-8">
        <Link to={ROUTES.MY_COURSES} className="text-sm font-semibold text-primary hover:underline">
          Back to My Courses
        </Link>
      </div>
    </div>
  );
};

export default CertificatePage;
