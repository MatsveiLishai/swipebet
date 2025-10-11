// Stub for router hook
export const useRouter = () => ({
  push: (path) => console.log('Navigate to:', path),
  back: () => console.log('Navigate back'),
  replace: (path) => console.log('Replace with:', path),
});
