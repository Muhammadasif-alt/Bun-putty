import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex min-h-12 items-center justify-center rounded-[10px] border-2 px-6 py-2 text-center text-base font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[#111] bg-[#8dc63f] text-[#111] hover:bg-[#a3d55c]',
        dark: 'border-[#111] bg-[#111] text-white hover:bg-[#333]',
        outline: 'border-[#111] text-[#111] hover:bg-black/10',
        accent: 'border-[#8dc63f] bg-[#8dc63f] text-[#111] hover:bg-[#a3d55c]',
        orange: 'min-w-40 border-[#f2650c] bg-[#f2650c] text-black hover:bg-[#ff873d]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export function Button({ asChild = false, variant, ...props }) {
  const Component = asChild ? Slot : 'button';
  return <Component data-slot="button" className={buttonVariants({ variant })} {...props} />;
}
