'use client';

import { useLazyQuery } from '@apollo/client/react';
import { useTranslations } from 'next-intl';
import { type FC, useState } from 'react';
import { Button, Icon, Typography } from '@/components';
import { GetSentences } from '@/graphql/gql/main-gql';
import type { ISentence } from '@/types/global';

interface IProps {
	/** Quote rendered on the server, so it is part of the HTML crawlers see. */
	initialQuote: ISentence | null;
}

interface ISentenceData {
	sentence?: ISentence | null;
}

export const QuoteRefresh: FC<IProps> = ({ initialQuote }) => {
	const t = useTranslations('HomePage');
	const [quote, setQuote] = useState<ISentence | null>(initialQuote);
	const [fetchQuote, { loading }] = useLazyQuery<ISentenceData>(GetSentences, {
		fetchPolicy: 'network-only',
	});

	const refresh = async () => {
		const { data } = await fetchQuote();
		if (data?.sentence) {
			setQuote(data.sentence);
		}
	};

	return (
		<div className="flex flex-col items-center gap-6">
			{quote && (
				<figure
					className="group relative w-full"
					aria-live="polite"
					aria-busy={loading}
				>
					<div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary to-accent opacity-30 blur transition duration-700 group-hover:opacity-50" />
					<div className="relative flex flex-col gap-6 rounded-2xl border border-br-regular bg-background-component p-8 sm:p-12">
						<Icon
							name="React"
							size="3em"
							aria-hidden="true"
							className="absolute right-6 top-6 opacity-10 text-tx-secondary sm:right-10 sm:top-10"
						/>
						<blockquote className="relative z-content text-xl italic leading-relaxed sm:text-2xl">
							<p>&ldquo;{quote.quote}&rdquo;</p>
						</blockquote>
						<figcaption className="flex items-center gap-3">
							<div className="h-px flex-1 bg-br-regular" />
							<Typography.Text className="text-base font-semibold text-primary sm:text-lg">
								<cite className="not-italic">{quote.author}</cite>
							</Typography.Text>
							<div className="h-px flex-1 bg-br-regular" />
						</figcaption>
					</div>
				</figure>
			)}
			<Button
				variant="outlined"
				color="primary"
				onClick={refresh}
				disabled={loading}
			>
				{t('newQuote')}
			</Button>
		</div>
	);
};
