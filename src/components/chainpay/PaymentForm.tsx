'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useToast } from "@/hooks/use-toast";
import { getOptimalRoute } from '@/app/actions';
import type { OptimizeBridgeRouteOutput } from '@/ai/flows/optimize-bridge-route';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cuboid, ArrowRight, CircleDollarSign, Loader2 } from 'lucide-react';

const formSchema = z.object({
  sourceChain: z.string().min(1, "Please select a source chain."),
  sourceToken: z.string().min(1, "Token symbol is required.").toUpperCase(),
  amount: z.coerce.number().positive("Amount must be a positive number."),
  destinationChain: z.string().min(1, "Please select a destination chain."),
  destinationStablecoin: z.string().min(1, "Please select a stablecoin."),
});

const chains = [
    { value: 'ethereum', label: 'Ethereum' },
    { value: 'solana', label: 'Solana' },
    { value: 'polygon', label: 'Polygon' },
    { value: 'avalanche', label: 'Avalanche' },
    { value: 'binance-smart-chain', label: 'BNB Chain' },
];

const stablecoins = [
    { value: 'usdc', label: 'USDC' },
    { value: 'usdt', label: 'USDT' },
    { value: 'dai', label: 'DAI' },
];

interface PaymentFormProps {
  onRouteFound: (data: OptimizeBridgeRouteOutput) => void;
  isSubmitting: boolean;
}

export function PaymentForm({ onRouteFound, isSubmitting: isPageSubmitting }: PaymentFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceChain: '',
      sourceToken: '',
      amount: 1000,
      destinationChain: '',
      destinationStablecoin: '',
    },
  });

  const { isSubmitting } = form.formState;

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const result = await getOptimalRoute(values);
      onRouteFound(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error Finding Route",
        description: error instanceof Error ? error.message : "An unknown error occurred.",
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Create a Payment</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_auto_1fr]">
              {/* From */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="sourceChain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>From</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a chain" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {chains.map(chain => (
                            <SelectItem key={chain.value} value={chain.value}>
                                <div className="flex items-center gap-2">
                                    <Cuboid className="h-4 w-4 text-muted-foreground" />
                                    {chain.label}
                                </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="sourceToken"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>You Send</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., ETH" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Arrow */}
              <div className="hidden items-center justify-center md:flex">
                <ArrowRight className="h-8 w-8 text-muted-foreground" />
              </div>

              {/* To */}
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="destinationChain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>To</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a chain" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {chains.map(chain => (
                            <SelectItem key={chain.value} value={chain.value}>
                                <div className="flex items-center gap-2">
                                    <Cuboid className="h-4 w-4 text-muted-foreground" />
                                    {chain.label}
                                </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="destinationStablecoin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Receiver Gets</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a stablecoin" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                           {stablecoins.map(coin => (
                            <SelectItem key={coin.value} value={coin.value}>
                                <div className="flex items-center gap-2">
                                    <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
                                    {coin.label}
                                </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="1000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isSubmitting || isPageSubmitting} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Find Optimal Route
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
