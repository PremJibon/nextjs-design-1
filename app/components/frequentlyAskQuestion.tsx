import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
export const FrequentlyAskQuestion = () => {
    return (
        <div className="w-full items-center justify-center ">


            <div>
                <div className="max-w-5xl w-full px-6 mx-auto flex flex-col py-20">
                    <p className="font-dm font-bold text-[#254887] text-[14px] leading-[40px] tracking-[2.1px] text-center uppercase">
                        Whats the function
                    </p>
                    <h1 className="font-dm font-bold  text-[36px] leading-[55px] tracking-[-1.5px] text-center">
                        Let’s see how it works
                    </h1>
                </div>
                <div className="max-w-5xl w-full px-6 mx-auto flex flex-col py-20">
                    <Accordion type="single" collapsible>
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Is it accessible?</AccordionTrigger>
                            <AccordionContent>
                                Yes. It adheres to the WAI-ARIA design pattern.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

            </div>
        </div>
    )
}
