import { Skeleton } from '@/components/ui/skeleton';
import {Card, CardContent} from "@/components/ui/card";


/**
 * Loading state for product detail page
 */
export default function Loading() {
    return (

        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="gap-3 mb-6">
              <Skeleton
                  className="mb-6 w-20 h-9"
              >

              </Skeleton>
              <div className={"flex gap-3"}>
                  <Skeleton className={"h-5 w-20"}/>
                  <Skeleton className={"h-5 w-20"}/>
                  <Skeleton className={"h-5 w-20"}/>
              </div>
          </div>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardContent className="p-6">
                        <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-gray-100">
                            <Skeleton
                                className="object-cover"
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6">
                    <div>
                        <Skeleton className="text-3xl font-bold mb-2 h-9"></Skeleton>
                        <Skeleton className={"w-20 h-5"}></Skeleton>
                    </div>

                    <div className="bg-primary/10 p-4 rounded-lg">
                        <Skeleton className="text-sm text-muted-foreground mb-1 h-5 w-20"></Skeleton>
                        <Skeleton className="text-3xl font-bold text-primary h-9" dir="rtl">

                        </Skeleton>
                    </div>

                    <div>
                        <Skeleton className="text-xl font-semibold mb-3 h-7 w-40"></Skeleton>
                        <Skeleton className="text-muted-foreground leading-relaxed  h-16">

                        </Skeleton>
                    </div>

                    <Skeleton
                        className="w-full h-10"
                    >
                    </Skeleton>
                </div>
            </div>
        </div>
    );
}