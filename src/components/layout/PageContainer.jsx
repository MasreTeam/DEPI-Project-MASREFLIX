export default function PageContainer({ as: Tag = 'div', className = '', children }) {
  return <Tag className={`mx-auto w-full max-w-page px-4 sm:px-6 lg:px-10 ${className}`}>{children}</Tag>;
}
